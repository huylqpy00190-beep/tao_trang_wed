import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Sparkles, Wand2 } from 'lucide-react';
import { INDUSTRY_OPTIONS } from './industryStrategies.js';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import { businessApi } from '../../../api/businessApi.js';
import { builderApi } from '../../../api/builderApi.js';

export default function IndustryConfig() {
  const navigate = useNavigate();
  const businessId = useBuilderStore((s) => s.businessId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const business = useBuilderStore((s) => s.business);
  const applyIndustryStrategy = useBuilderStore((s) => s.applyIndustryStrategy);

  const [applyingId, setApplyingId] = useState(null);

  const handleApplyBlueprint = async (strategy) => {
    setApplyingId(strategy.id);
    applyIndustryStrategy(strategy.id, { syncNavAndPages: true, syncHero: true });

    try {
      await businessApi.update(businessId, { industry: strategy.id });
      const latest = useBuilderStore.getState();
      await builderApi.savePageBySlug(websiteId, '/', {
        name: 'Home',
        nodes_json: latest.nodes,
        root_node_id: latest.rootNodeId,
      });
    } catch {
      // Vẫn giữ trạng thái đã áp dụng trong Store nếu chạy offline
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-white">Chiến lược Ngành nghề (Strategy Pattern)</h1>
        <p className="mt-1 text-sm text-slate-400">
          Chọn một bộ chiến lược ngành nghề để tự động cấu hình Menu gợi ý trên Sidebar, liên kết điều hướng{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-sky-400">NavClassic</code> và nội dung{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-sky-400">HeroBanner</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {INDUSTRY_OPTIONS.map((strategy) => {
          const isCurrent = business?.industry === strategy.id;

          return (
            <div
              key={strategy.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                isCurrent
                  ? 'border-blue-500 bg-blue-600/10 ring-2 ring-blue-500/30'
                  : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${strategy.badgeClass}`}>
                    {strategy.shortLabel}
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <Check className="h-3.5 w-3.5" /> Đang dùng
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-lg font-bold text-white">{strategy.label}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{strategy.description}</p>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <Sparkles className="h-3 w-3 text-sky-400" />
                    <span>Menu gợi ý tự động</span>
                  </div>
                  {strategy.suggestedSidebarMenus.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs"
                    >
                      <span className="truncate text-slate-200">{m.label}</span>
                      <span className="shrink-0 font-mono text-[10px] text-sky-400">{m.slug}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 pt-4 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => handleApplyBlueprint(strategy)}
                  disabled={applyingId === strategy.id}
                  className={`w-full rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                      : 'bg-blue-600 text-white hover:bg-blue-500'
                  }`}
                >
                  {applyingId === strategy.id
                    ? 'Đang áp dụng...'
                    : isCurrent
                      ? 'Đồng bộ lại Mẫu ngành này'
                      : 'Áp dụng Chiến lược này'}
                </button>

                {isCurrent && (
                  <button
                    type="button"
                    onClick={() => navigate(websiteId ? `/builder/${websiteId}` : '/builder')}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 py-2 text-xs font-medium text-sky-300 hover:bg-slate-800 cursor-pointer"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    <span>Mở trong Builder Studio</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
