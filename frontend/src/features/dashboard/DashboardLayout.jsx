import React, { useEffect } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  LayoutTemplate,
  Building2,
  Briefcase,
  Image as ImageIcon,
  Settings,
  Sparkles,
  ChevronRight,
  Wand2,
  Globe,
} from 'lucide-react';
import { useBuilderStore } from '../builder/store/useBuilderStore.js';
import { getIndustryStrategy } from './IndustryConfig/industryStrategies.js';
import { businessApi } from '../../api/businessApi.js';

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
  const businessId = useBuilderStore((s) => s.businessId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const business = useBuilderStore((s) => s.business);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const setBusiness = useBuilderStore((s) => s.setBusiness);
  const ensurePageBySlug = useBuilderStore((s) => s.ensurePageBySlug);

  // Đồng bộ hồ sơ doanh nghiệp từ MySQL để Sidebar luôn hiển thị đúng ngành nghề đã lưu
  useEffect(() => {
    businessApi
      .getById(businessId)
      .then((res) => {
        if (res?.data) setBusiness(res.data);
      })
      .catch(() => {});
  }, [businessId, setBusiness]);

  const strategy = getIndustryStrategy(business?.industry);
  const builderTargetUrl = websiteId ? `/builder/${websiteId}` : '/builder';

  const handleOpenSuggestedPage = (menuItem) => {
    ensurePageBySlug(menuItem.slug, menuItem.label);
    navigate(builderTargetUrl);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar Quản trị + Menu gợi ý động theo Industry Strategy */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-slate-800/90 bg-slate-950 p-4">
        {/* Thương hiệu & Badge ngành nghề */}
        <div className="mb-6 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-bold text-white">
              {business?.name || 'Web Builder Platform'}
            </span>
            <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${strategy.badgeClass}`}>
              {strategy.shortLabel}
            </span>
          </div>
          <div className="mt-1 truncate font-mono text-[11px] text-slate-500">
            /site/{subdomain}
          </div>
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
        <div className="mt-6 space-y-1.5">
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
                <div className="truncate font-medium">{item.label}</div>
                <div className="font-mono text-[10px] text-slate-500 group-hover:text-sky-400">
                  {item.slug}
                </div>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-400" />
            </button>
          ))}
        </div>

        {/* Nút chuyển nhanh sang Studio & Trang Public */}
        <div className="mt-auto space-y-2 pt-6">
          <Link
            to={builderTargetUrl}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-indigo-500 no-underline"
          >
            <Wand2 className="h-4 w-4" />
            <span>Mở Builder Studio</span>
          </Link>

          <Link
            to={`/site/${subdomain}`}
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
      <main className="flex-1 overflow-y-auto p-6 sm:p-10">
        <Outlet />
      </main>
    </div>
  );
}
