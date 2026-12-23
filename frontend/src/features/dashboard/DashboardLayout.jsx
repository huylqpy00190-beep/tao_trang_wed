import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  LayoutTemplate,
  Building2,
  Briefcase,
  Image as ImageIcon,
  Settings,
  Sparkles,
  ChevronRight,
  ChevronsUpDown,
  Check,
  Plus,
  Wand2,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { useBuilderStore } from '../builder/store/useBuilderStore.js';
import { getIndustryStrategy } from './IndustryConfig/industryStrategies.js';
import { businessApi } from '../../api/businessApi.js';
import { builderApi } from '../../api/builderApi.js';

const CORE_NAV_ITEMS = [
  { to: '/dashboard/websites', label: 'Website của tôi', icon: LayoutGrid },
  { to: '/dashboard/templates', label: 'Kho Mẫu Website', icon: LayoutTemplate },
  { to: '/dashboard/profile', label: 'Hồ sơ Doanh nghiệp', icon: Building2 },
  { to: '/dashboard/industry', label: 'Chiến lược Ngành nghề', icon: Briefcase },
  { to: '/dashboard/media', label: 'Thư viện Media', icon: ImageIcon },
  { to: '/dashboard/settings', label: 'Cài đặt Website & Domain', icon: Settings },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const switcherRef = useRef(null);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [localSites, setLocalSites] = useState([]);

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileSidebarOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const businessId = useBuilderStore((s) => s.businessId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const websiteName = useBuilderStore((s) => s.websiteName);
  const websiteStatus = useBuilderStore((s) => s.websiteStatus);
  const storeWebsitesList = useBuilderStore((s) => s.websitesList);
  const business = useBuilderStore((s) => s.business);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const setBusiness = useBuilderStore((s) => s.setBusiness);
  const setWebsitesList = useBuilderStore((s) => s.setWebsitesList);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);
  const ensurePageBySlug = useBuilderStore((s) => s.ensurePageBySlug);

  // Luôn an toàn ngay cả khi HMR giữ store cũ chưa có trường websitesList
  const websitesList =
    Array.isArray(storeWebsitesList) && storeWebsitesList.length > 0
      ? storeWebsitesList
      : localSites;

  // Đồng bộ hồ sơ doanh nghiệp & danh sách Website từ MySQL để bộ chọn Site luôn cập nhật
  useEffect(() => {
    businessApi
      .getById(businessId)
      .then((res) => {
        if (res?.data) setBusiness?.(res.data);
      })
      .catch(() => {});

    builderApi
      .listWebsites(businessId)
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setLocalSites(res.data);
          if (typeof setWebsitesList === 'function') {
            setWebsitesList(res.data);
          } else {
            const matched = res.data.find((w) => w.id === websiteId) || res.data[0];
            if (matched) setActiveWebsiteMeta?.(matched);
          }
        }
      })
      .catch(() => {});
  }, [businessId, setBusiness, setWebsitesList, setActiveWebsiteMeta]);

  // Đóng dropdown chọn site khi click ra ngoài
  useEffect(() => {
    if (!switcherOpen) return undefined;
    const handleOutside = (e) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target)) {
        setSwitcherOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, [switcherOpen]);

  const strategy = getIndustryStrategy(business?.industry);
  const activeSite =
    websitesList.find((w) => w.id === websiteId) || {
      id: websiteId || 'web-default',
      name: websiteName || business?.name || 'La Maison Bistro',
      subdomain: subdomain || 'lamaison',
      status: websiteStatus || 'published',
    };
  const builderTargetUrl = activeSite.id ? `/builder/${activeSite.id}` : '/builder';
  const liveSiteUrl = `/site/${activeSite.subdomain}${activeSite.status === 'published' ? '' : '?preview=1'}`;

  const handleSelectSite = (site) => {
    setActiveWebsiteMeta?.(site);
    setSwitcherOpen(false);
  };

  const handleOpenSuggestedPage = (menuItem) => {
    ensurePageBySlug?.(menuItem.slug, menuItem.label);
    setMobileSidebarOpen(false);
    navigate(builderTargetUrl);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 lg:flex-row">
      {/* Thanh Header Gọn trên Mobile & Tablet (< lg) */}
      <header className="sticky top-0 z-30 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/95 px-4 py-2 backdrop-blur-md lg:hidden">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            aria-label="Mở menu quản trị"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            {mobileSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <div className="min-w-0 flex-1">
            <div className="break-words text-xs font-bold leading-snug text-white">{activeSite.name}</div>
            <div className="break-all font-mono text-[10px] leading-tight text-sky-400">
              /site/{activeSite.subdomain}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={liveSiteUrl}
            target="_blank"
            rel="noreferrer"
            title="Xem trang xuất bản"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-emerald-400 hover:bg-slate-800 no-underline"
          >
            <Globe className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={builderTargetUrl}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow no-underline"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>Builder</span>
          </Link>
        </div>
      </header>

      {/* Lớp phủ mờ khi mở Sidebar trên Mobile / Tablet */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Quản trị + Bộ chọn Website + Menu gợi ý động */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-slate-800/90 bg-slate-950 p-4 transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:max-w-none lg:translate-x-0 lg:transition-none ${
          mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div className="mb-3 flex items-center justify-between lg:hidden">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Bảng điều khiển
          </span>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Đóng menu quản trị"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {/* Bộ chọn Website đang quản trị (Site Switcher) */}
        <div ref={switcherRef} className="relative mb-4">
          <button
            type="button"
            onClick={() => setSwitcherOpen((prev) => !prev)}
            title="Nhấn để chọn Website đang quản trị"
            className={`group w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
              switcherOpen
                ? 'border-sky-500 bg-slate-900 ring-2 ring-sky-500/25'
                : 'border-slate-800/90 bg-slate-900/70 hover:border-sky-500/50 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="break-words text-[11px] font-semibold leading-snug text-slate-400">
                {business?.name || 'La Maison Bistro'}
              </span>
              <span
                className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${strategy.badgeClass}`}
              >
                {strategy.shortLabel}
              </span>
            </div>

            <div className="mt-1.5 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="break-words text-xs font-bold leading-snug text-white" title={activeSite.name}>
                  {activeSite.name}
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      activeSite.status === 'published' ? 'bg-teal-400' : 'bg-amber-400'
                    }`}
                  />
                  <span className="break-all font-mono text-[10.5px] leading-tight text-sky-400">
                    /site/{activeSite.subdomain}
                  </span>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-950/90 px-2 py-1 text-[10px] font-semibold text-sky-300 transition-colors group-hover:border-sky-500/50 group-hover:text-white">
                <span>Đổi site</span>
                <ChevronsUpDown className="h-3 w-3 text-sky-400" />
              </span>
            </div>
          </button>

          {switcherOpen && (
            <div className="absolute right-0 left-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/80">
              <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Chọn Website ({websitesList.length || 1} site)
                </span>
                <span className="text-[10px] text-sky-400">Click để chuyển</span>
              </div>

              <div className="max-h-80 overflow-y-auto py-1.5">
                {(websitesList.length > 0 ? websitesList : [activeSite]).map((site) => {
                  const isSelected = site.id === activeSite.id;
                  const isPub = site.status === 'published';
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => handleSelectSite(site)}
                      className={`flex w-full items-center gap-2.5 px-3 py-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600/20 text-white'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      {site.thumbnail_url ? (
                        <img
                          src={site.thumbnail_url}
                          alt={site.name}
                          className="h-8 w-11 shrink-0 rounded-md border border-slate-700 object-cover"
                        />
                      ) : (
                        <div className="flex h-8 w-11 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800">
                          <Globe className="h-3.5 w-3.5 text-slate-400" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="break-words text-xs font-semibold leading-snug text-white">{site.name}</div>
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isPub ? 'bg-teal-400' : 'bg-amber-400'
                            }`}
                          />
                          <span className="break-all font-mono text-[10px] leading-tight text-sky-400/90">
                            /site/{site.subdomain}
                          </span>
                        </div>
                      </div>

                      {isSelected && <Check className="h-4 w-4 shrink-0 text-sky-400" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-800 bg-slate-950/70 p-2">
                <button
                  type="button"
                  onClick={() => {
                    setSwitcherOpen(false);
                    navigate('/dashboard/websites');
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-sky-400 transition-colors hover:border-sky-500/40 hover:bg-slate-800 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Quản lý & Tạo Website mới</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Nhóm 1: QUẢN TRỊ CHUNG */}
        <div className="space-y-1">
          <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Quản trị Chung
          </div>
          {CORE_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors no-underline ${
                  isActive
                    ? 'bg-blue-600/15 text-sky-400 ring-1 ring-blue-500/30 font-semibold'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        {/* Nhóm 2: Danh sách Menu Gợi ý Động (Industry Strategy Pattern) */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between px-2.5 pb-1">
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400">
              <Sparkles className="h-3 w-3" />
              <span>Menu Gợi ý: {strategy.shortLabel}</span>
            </span>
          </div>

          {strategy.suggestedSidebarMenus.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleOpenSuggestedPage(item)}
              title={`Thiết kế trang ${item.label} (${item.slug}) trong Builder`}
              className="group flex w-full items-center justify-between rounded-xl border border-slate-800/70 bg-slate-900/40 px-3 py-2 text-left text-xs text-slate-300 transition-all hover:border-blue-500/50 hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <div className="min-w-0 pr-2">
                <div className="break-words font-medium leading-snug">{item.label}</div>
                <div className="font-mono text-[10px] text-slate-500 group-hover:text-sky-400">
                  {item.slug}
                </div>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-400" />
            </button>
          ))}
        </div>

        {/* Nút chuyển nhanh sang Studio & Trang Public của Website đang chọn */}
        <div className="mt-auto space-y-2 pt-4">
          <Link
            to={builderTargetUrl}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-indigo-500 no-underline"
          >
            <Wand2 className="h-4 w-4" />
            <span>Mở Builder Studio</span>
          </Link>

          <Link
            to={liveSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white no-underline"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span>Xem trang xuất bản</span>
          </Link>
        </div>
      </aside>

      {/* Khu vực nội dung chính */}
      <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 xl:p-8 2xl:p-10">
        <Outlet />
      </main>
    </div>
  );
}
