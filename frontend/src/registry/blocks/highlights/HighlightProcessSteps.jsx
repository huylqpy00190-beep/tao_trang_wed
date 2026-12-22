import React from 'react';
import { ShieldCheck, CheckCircle2, XCircle, Award, ArrowRight } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_CRITERIA = [
  {
    topic: 'Độ tươi nguyên liệu hải sản',
    ourStandard: 'Bơi sống tại bể oxy tuần hoàn, khách duyệt tại bàn mới chế biến',
    commonPractice: 'Hải sản cấp đông dài ngày hoặc ướp đá sẵn trong kho',
  },
  {
    topic: 'Định lượng & Cân đo',
    ourStandard: 'Cân điện tử minh bạch trừ rổ 100%, in phiếu trọng lượng rõ ràng',
    commonPractice: 'Cân ước lượng trong bếp hoặc lẫn nước/dây buộc dày',
  },
  {
    topic: 'Nước dùng & Gia vị nền',
    ourStandard: 'Ninh chậm 36 giờ từ xương & rau củ hữu cơ, không bột ngọt công nghiệp',
    commonPractice: 'Sử dụng cốt gia vị tổng hợp và hương liệu tạo ngọt nhanh',
  },
  {
    topic: 'Dầu chiên & Nhiệt độ bếp',
    ourStandard: 'Dầu mới mỗi ca phục vụ, nướng trên than trắng Binchotan không khói độc',
    commonPractice: 'Tái sử dụng dầu chiên nhiều lần, than củi thường dễ ám khói',
  },
];

const NEW_CRITERION = {
  topic: 'Tiêu chí chất lượng mới',
  ourStandard: 'Tiêu chuẩn khắt khe được áp dụng tại nhà hàng',
  commonPractice: 'Cách làm phổ biến thông thường trên thị trường',
};

export const HighlightProcessStepsConfig = {
  type: 'HighlightProcessSteps',
  category: '05_highlights',
  variantCode: '05 · Đối Chiếu Chuẩn Bếp',
  iconName: 'ShieldCheck',
  label: '05 · Điểm Nhấn Bảng Đối Chiếu Chuẩn Bếp & Truy Xuất Nguồn Gốc',
  isContainer: false,
  defaultProps: {
    sectionId: 'highlights',
    eyebrow: 'MINH BẠCH CHẤT LƯỢNG NGUYÊN LIỆU',
    heading: 'Vì sao thực khách sành ăn chọn chuẩn bếp tại {{business.name}}?',
    subtitle:
      'Đặt sự trung thực và sức khỏe thực khách lên hàng đầu bằng những tiêu chuẩn có thể kiểm chứng ngay tại bàn.',
    ourColumnTitle: 'Chuẩn Bếp {{business.name}}',
    otherColumnTitle: 'Quán ăn đại trà',
    criteria: DEFAULT_CRITERIA,
    sealBadge: 'CHỨNG NHẬN BẾP MỞ CHUẨN SẠCH',
    sealTitle: 'Nhật ký kiểm định đầu ngày 05:30 AM',
    sealText:
      'Mỗi lô hải sản và rau củ nhập bếp đều có sổ lưu mẫu 24h, kiểm tra độ tươi cảm quan bởi Bếp trưởng trước khi mở cửa đón khách.',
    sealMetric: '100% Đổi món mới miễn phí nếu thực khách chưa hài lòng hương vị',
    ctaLabel: 'Trải nghiệm chuẩn bếp ngay',
    ctaHref: '#booking',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    accentColor: '#0f766e',
    featuredCardBgColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khối đối chiếu', type: 'text' },
    { key: 'subtitle', label: 'Mô tả phụ', type: 'textarea' },
    { key: 'ourColumnTitle', label: 'Tiêu đề cột Chuẩn nhà hàng', type: 'text' },
    { key: 'otherColumnTitle', label: 'Tiêu đề cột Đối chiếu thị trường', type: 'text' },
    {
      key: 'criteria',
      label: 'Danh sách tiêu chí đối chiếu',
      type: 'cardList',
      itemLabel: 'Tiêu chí',
      addLabel: 'Thêm dòng đối chiếu',
      titleKey: 'topic',
      subtitleKey: 'ourStandard',
      defaultItems: DEFAULT_CRITERIA,
      defaultItem: NEW_CRITERION,
      fields: [
        { key: 'topic', label: 'Hạng mục kiểm chứng', type: 'text' },
        { key: 'ourStandard', label: 'Tiêu chuẩn tại nhà hàng (✓)', type: 'textarea' },
        { key: 'commonPractice', label: 'Cách làm phổ biến (✕)', type: 'textarea' },
      ],
    },
    { key: 'sealBadge', label: 'Nhãn thẻ Chứng nhận bên phải', type: 'text' },
    { key: 'sealTitle', label: 'Tiêu đề thẻ Chứng nhận', type: 'text' },
    { key: 'sealText', label: 'Nội dung thẻ Chứng nhận', type: 'textarea' },
    { key: 'sealMetric', label: 'Cam kết bảo chứng vàng', type: 'text' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền bảng đối chiếu', type: 'color', group: 'card' },
    { key: 'featuredCardBgColor', label: 'Nền thẻ Chứng nhận nổi bật', type: 'color', group: 'featuredCard' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function HighlightProcessSteps(props) {
  const {
    eyebrow = '',
    heading = '',
    subtitle = '',
    ourColumnTitle = 'Chuẩn Bếp {{business.name}}',
    otherColumnTitle = 'Quán ăn đại trà',
    sealBadge = '',
    sealTitle = '',
    sealText = '',
    sealMetric = '',
    ctaLabel = 'Trải nghiệm chuẩn bếp ngay',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    featuredCardBgColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'highlights');

  const { items: criteria, addCard, removeCard } = useCanvasCardList({
    propKey: 'criteria',
    resolvedProps: props,
    defaultItems: DEFAULT_CRITERIA,
    newItemTemplate: NEW_CRITERION,
  });

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-14 sm:px-6 sm:py-20"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.12}
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subtitle}
            </ScrollReveal>
          )}
        </div>

        {/* Lưới 8/4: Bảng đối chiếu chuẩn sạch bên trái + Thẻ Chứng nhận truy xuất bên phải */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div
              className="overflow-hidden rounded-3xl border shadow-lg"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              {/* Header Bảng Đối Chiếu */}
              <div
                className="hidden grid-cols-12 border-b px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider md:grid"
                style={{ borderColor: theme.cardBorderColor }}
              >
                <div className="col-span-3" style={{ color: theme.cardTextColor }}>
                  Hạng mục
                </div>
                <div className="col-span-5" style={{ color: theme.priceColor }}>
                  {ourColumnTitle}
                </div>
                <div className="col-span-4 opacity-70" style={{ color: theme.cardTextColor }}>
                  {otherColumnTitle}
                </div>
              </div>

              <StaggerContainer stagger={0.075} className="divide-y" style={{ borderColor: theme.cardBorderColor }}>
                {criteria.map((row, idx) => (
                  <StaggerItem
                    key={idx}
                    className="group relative grid grid-cols-1 gap-3 p-5 transition-colors duration-200 hover:bg-black/[0.02] md:grid-cols-12 md:items-start md:gap-4 md:px-6"
                    style={{ borderColor: theme.cardBorderColor }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá tiêu chí ${row.topic || idx + 1}`}
                      onClick={() => removeCard(idx)}
                    />
                    <div
                      className="text-sm font-extrabold md:col-span-3"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {row.topic}
                    </div>
                    <div className="flex items-start gap-2 text-xs leading-relaxed md:col-span-5 sm:text-sm">
                      <CheckCircle2
                        className="agy-icon-micro mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentColor }}
                      />
                      <div>
                        <span
                          className="mr-1 text-[10px] font-extrabold uppercase tracking-wider md:hidden"
                          style={{ color: theme.priceColor }}
                        >
                          {ourColumnTitle}:
                        </span>
                        <span className="font-semibold" style={{ color: theme.cardTitleColor }}>
                          {row.ourStandard}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-xs leading-relaxed opacity-75 md:col-span-4">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.cardTextColor }}
                      />
                      <div>
                        <span
                          className="mr-1 text-[10px] font-bold uppercase tracking-wider md:hidden"
                          style={{ color: theme.cardTextColor }}
                        >
                          {otherColumnTitle}:
                        </span>
                        <span style={{ color: theme.cardTextColor }}>{row.commonPractice}</span>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            <CanvasAddCardBar
              label="Thêm tiêu chí đối chiếu chất lượng"
              isEmpty={criteria.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </div>

          {/* Cột phải: Thẻ Chứng Nhận Kiểm Định & Bảo Chứng */}
          <ScrollReveal direction="right" delay={0.16} className="lg:col-span-4">
            <HoverLiftCard
              lift={6}
              className="group agy-featured-shimmer flex flex-col justify-between rounded-3xl p-7 shadow-2xl"
              style={{
                backgroundColor: theme.featuredCardBgColor,
                color: theme.featuredCardTextColor,
                '--featured-glow': theme.accentColor,
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="agy-icon-micro flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    <Award className="h-5 w-5" />
                  </span>
                  {sealBadge && (
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wider"
                      style={{ color: theme.featuredPriceColor }}
                    >
                      {sealBadge}
                    </span>
                  )}
                </div>

                {sealTitle && (
                  <h3
                    className="font-serif text-2xl font-bold leading-snug"
                    style={{ color: theme.featuredCardTitleColor }}
                  >
                    {sealTitle}
                  </h3>
                )}

                {sealText && <p className="text-sm leading-relaxed">{sealText}</p>}

                {sealMetric && (
                  <div
                    className="rounded-2xl border p-4 text-xs font-bold leading-relaxed"
                    style={{
                      borderColor: 'rgba(255,255,255,0.16)',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      color: theme.featuredCardTitleColor,
                    }}
                  >
                    ✓ {sealMetric}
                  </div>
                )}
              </div>

              {ctaLabel && (
                <div className="mt-7">
                  <ShineButton
                    href={ctaHref}
                    onClick={handleAnchorClick}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-lg no-underline"
                    style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </ShineButton>
                </div>
              )}
            </HoverLiftCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
