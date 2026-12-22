import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Loader2, Globe, Wand2, Eye } from 'lucide-react';
import { builderApi } from '../../api/builderApi.js';
import NodeRenderer from '../../renderer/NodeRenderer.jsx';
import { scrollToSectionId } from '../../shared/blockTheme.js';
import { useBuilderStore } from '../builder/store/useBuilderStore.js';

/**
 * Trang Public Website (/site/:subdomain/:slug?)
 * - Gọi API Backend lấy `nodes_json` + `business` + `website.global_config` từ MySQL
 * - Render trực tiếp bằng Recursive `NodeRenderer` ở chế độ `isEditMode = false` (sạch 100%, không có khung kéo-thả)
 */
export default function PublicWebsitePage() {
  const { subdomain = 'lamaison', slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const isPreview = searchParams.get('preview') === '1' || searchParams.get('preview') === 'true';
  const normalizedSlug = !slug || slug === 'home' ? '/' : `/${slug.replace(/^\/+/, '')}`;

  // Fallback từ Store local khi chạy chế độ Preview mà chưa bật Backend MySQL
  const fallbackStoreNodes = useBuilderStore((s) => s.nodes);
  const fallbackStoreRootId = useBuilderStore((s) => s.rootNodeId);
  const fallbackStoreBusiness = useBuilderStore((s) => s.business);

  const [sitePayload, setSitePayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorInfo, setErrorInfo] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorInfo(null);

    builderApi
      .getPublicSite(subdomain, normalizedSlug, { preview: isPreview })
      .then((res) => {
        if (!active) return;
        setSitePayload(res?.data || null);
      })
      .catch((err) => {
        if (!active) return;

        // Nếu đang mở ?preview=1 mà Backend chưa khởi động, fallback mượt về dữ liệu hiện tại trong Store
        if (isPreview && !err?.code) {
          setSitePayload({
            isPreview: true,
            isOfflineFallback: true,
            website: { subdomain, global_config: { fontFamily: 'Inter' }, status: 'draft' },
            business: fallbackStoreBusiness,
            pages: [{ name: 'Home', slug: '/' }],
            currentPage: {
              name: 'Home',
              slug: normalizedSlug,
              root_node_id: fallbackStoreRootId,
              nodes_json: fallbackStoreNodes,
            },
          });
          return;
        }

        setErrorInfo({
          code: err?.code || 'FETCH_ERROR',
          message: err?.message || 'Không thể tải dữ liệu website từ máy chủ.',
          fallbackData: err?.data || null,
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [subdomain, normalizedSlug, isPreview, fallbackStoreBusiness, fallbackStoreNodes, fallbackStoreRootId]);

  // Cập nhật tiêu đề tab trình duyệt theo tên Trang & Doanh nghiệp
  useEffect(() => {
    if (sitePayload?.business?.name) {
      const pageTitle = sitePayload.currentPage?.name || 'Trang chủ';
      document.title = `${pageTitle} — ${sitePayload.business.name}`;
    }
  }, [sitePayload]);

  // Cuộn tới khối đích khi vào trang kèm hash (#gallery, #menu, ...)
  useEffect(() => {
    if (!sitePayload || typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const t = window.setTimeout(() => scrollToSectionId(hash.slice(1)), 350);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [sitePayload]);

  // Điều hướng mượt các đường dẫn nội bộ (vd: /menu, /booking, /) trong phạm vi /site/:subdomain
  const handleInternalLinkIntercept = (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;
    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || /^https?:\/\//i.test(rawHref) || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
      if (rawHref && rawHref.startsWith('#') && rawHref.length > 1) {
        e.preventDefault();
        scrollToSectionId(rawHref.slice(1));
      } else if (rawHref === '#') {
        e.preventDefault();
      }
      return;
    }

    if (rawHref.startsWith('/')) {
      e.preventDefault();
      const cleanSlug = rawHref.replace(/^\/+/, '');
      const previewSuffix = isPreview ? '?preview=1' : '';
      const nextUrl = cleanSlug ? `/site/${subdomain}/${cleanSlug}${previewSuffix}` : `/site/${subdomain}${previewSuffix}`;
      navigate(nextUrl);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white text-slate-700">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <p className="mt-3 text-sm font-medium">Đang tải website {subdomain}...</p>
      </div>
    );
  }

  // Trạng thái lỗi (chưa xuất bản, không tìm thấy website, hoặc trang con chưa tạo)
  if (errorInfo) {
    const isUnpublished = errorInfo.code === 'WEBSITE_NOT_PUBLISHED';
    const isPageMissing = errorInfo.code === 'PAGE_NOT_FOUND';

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-100">
        <div className="max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-sky-400">
            <Globe className="h-6 w-6" />
          </div>

          <h1 className="text-lg font-bold text-white">
            {isUnpublished
              ? 'Website chưa được xuất bản'
              : isPageMissing
                ? 'Không tìm thấy trang yêu cầu'
                : 'Không thể truy cập Website'}
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-slate-400">{errorInfo.message}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {isPageMissing && (
              <Link
                to={`/site/${subdomain}${isPreview ? '?preview=1' : ''}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 no-underline"
              >
                Về Trang chủ Website
              </Link>
            )}

            {isUnpublished && (
              <Link
                to={`/site/${subdomain}?preview=1`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/50 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 no-underline"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Xem bản nháp (Preview)</span>
              </Link>
            )}

            <Link
              to={website?.id ? `/builder/${website.id}` : '/builder'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 no-underline"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>Mở Builder Studio</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { website, business, currentPage } = sitePayload || {};
  const globalConfig = website?.global_config || {};
  const rootId = currentPage?.root_node_id || 'root';
  const nodesMap = currentPage?.nodes_json || {};

  return (
    <div
      onClick={handleInternalLinkIntercept}
      className="overflow-x-clip-safe min-h-screen w-full bg-white text-slate-900"
      style={{
        '--site-sticky-top': isPreview ? '37px' : '0px',
        fontFamily: globalConfig.fontFamily
          ? `${globalConfig.fontFamily}, Inter, sans-serif`
          : undefined,
      }}
    >
      {/* Thanh thông báo nhỏ chỉ hiện khi đang mở chế độ ?preview=1 */}
      {isPreview && (
        <div className="sticky top-0 z-50 flex h-[37px] items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/95 px-3 text-xs text-slate-200 backdrop-blur-md sm:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-300 sm:px-2">
              Preview
            </span>
            <span className="truncate">
              <span className="hidden sm:inline">Đang xem bản xem trước của </span>
              <strong>{business?.name || subdomain}</strong> ({currentPage?.slug})
            </span>
          </div>
          <Link
            to={website?.id ? `/builder/${website.id}` : '/builder'}
            className="shrink-0 whitespace-nowrap rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-500 no-underline sm:px-3"
          >
            Quay lại Studio
          </Link>
        </div>
      )}

      {/* Render toàn bộ cây AST bằng NodeRenderer với isEditMode = false (không khung kéo-thả) */}
      <NodeRenderer
        nodeId={rootId}
        isEditMode={false}
        externalNodes={nodesMap}
        externalRootId={rootId}
        externalBusiness={business}
      />
    </div>
  );
}
