import React from 'react';
import { ShieldCheck, CheckCircle2, PhoneCall, Award, Sparkles } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
} from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  HoverLiftCard,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_PLEDGES = [
  {
    code: 'CAM KẾT 01',
    title: 'Cân điện tử minh bạch tại bàn',
    desc: 'Khách hàng trực tiếp kiểm tra hải sản bơi sống và trọng lượng thực tế đã trừ rổ trước khi bếp chế biến.',
  },
  {
    code: 'CAM KẾT 02',
    title: 'Đổi món mới 100% không tính phí',
    desc: 'Sẵn sàng chế biến lại hoặc đổi món ngay lập tức nếu độ chín hay hương vị chưa đúng yêu cầu của thực khách.',
  },
  {
    code: 'CAM KẾT 03',
    title: 'Giá niêm yết rõ ràng · Không phí ẩn',
    desc: 'Miễn phí khăn lạnh, trà thảo mộc chào mừng và không thu phụ phí phòng riêng với đoàn đặt bàn trước.',
  },
  {
    code: 'CAM KẾT 04',
    title: 'Lưu mẫu kiểm định VSATTP 24 giờ',
    desc: 'Tuân thủ nghiêm ngặt quy chuẩn bếp một chiều, nguồn nước lọc RO và lưu mẫu thực phẩm mỗi ca phục vụ.',
  },
];

const NEW_PLEDGE = {
  code: 'CAM KẾT MỚI',
  title: 'Cam kết dịch vụ & chất lượng',
  desc: 'Nội dung bảo chứng quyền lợi dành cho thực khách dùng bữa tại nhà hàng.',
};

export const TrustSplitFaqGuaranteeConfig = {
  type: 'TrustSplitFaqGuarantee',
  category: '08_trust',
  variantCode: '05 · Hộ Chiếu An Toàn',
  iconName: 'ShieldCheck',
  label: '05 · Hiến Chương An Toàn Thực Phẩm & 4 Bảo Chứng Thực Khách',
  isContainer: false,
  defaultProps: {
    sectionId: 'reviews',
    eyebrow: 'BẢO CHỨNG CHẤT LƯỢNG & AN TOÀN',
    heading: 'Hiến chương phục vụ minh bạch dành cho thực khách tại {{business.name}}',
    certCode: 'CHỨNG NHẬN VSATTP & BẾP MỞ CHUẨN HACCP',
    certTitle: '100% Nguyên liệu có hồ sơ truy xuất vùng đánh bắt & nông trại',
    certDesc:
      'Chúng tôi tin rằng sự an tâm của gia đình bạn quan trọng không kém hương vị món ăn. Mọi phản hồi tại bàn đều được Quản lý ca xử lý trực tiếp trong vòng 3 phút.',
    managerHotlineLabel: 'Đường dây nóng Quản lý Chất lượng',
    managerHotline: '{{business.phone}}',
    partnersRibbon:
      'Vùng biển Nha Trang – Phú Quốc | Rau hữu cơ Đà Lạt VietGAP | Thịt bò Úc – Mỹ nhập khẩu chính ngạch | Hầm vang bảo quản 14°C',
    pledges: DEFAULT_PLEDGES,
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    accentColor: '#0f766e',
    featuredCardBgColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Hiến chương Bảo chứng', type: 'text' },
    { key: 'certCode', label: 'Mã / Nhãn chứng nhận VSATTP', type: 'text' },
    { key: 'certTitle', label: 'Tiêu đề Thẻ Hộ chiếu An toàn', type: 'text' },
    { key: 'certDesc', label: 'Mô tả Thẻ Hộ chiếu An toàn', type: 'textarea' },
    { key: 'managerHotlineLabel', label: 'Nhãn Hotline Quản lý chất lượng', type: 'text' },
    { key: 'managerHotline', label: 'Số Hotline Quản lý', type: 'text' },
    {
      key: 'partnersRibbon',
      label: 'Dải đối tác cung ứng chuẩn sạch (ngăn cách bằng dấu |)',
      type: 'textarea',
    },
    {
      key: 'pledges',
      label: 'Danh sách Thẻ Cam kết quyền lợi thực khách',
      type: 'cardList',
      itemLabel: 'Cam kết',
      addLabel: 'Thêm thẻ cam kết',
      titleKey: 'title',
      subtitleKey: 'code',
      defaultItems: DEFAULT_PLEDGES,
      defaultItem: NEW_PLEDGE,
      fields: [
        { key: 'code', label: 'Mã cam kết (VD: CAM KẾT 01)', type: 'text' },
        { key: 'title', label: 'Tiêu đề cam kết', type: 'text' },
        { key: 'desc', label: 'Chi tiết quyền lợi bảo vệ khách hàng', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền thẻ cam kết', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ cam kết', type: 'color', group: 'card' },
    { key: 'featuredCardBgColor', label: 'Nền thẻ Hộ chiếu An toàn', type: 'color', group: 'featuredCard' },
  ],
};

export default function TrustSplitFaqGuarantee(props) {
  const {
    eyebrow = '',
    heading = '',
    certCode = '',
    certTitle = '',
    certDesc = '',
    managerHotlineLabel = 'Đường dây nóng Quản lý Chất lượng',
    managerHotline = '{{business.phone}}',
    partnersRibbon = '',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    featuredCardBgColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'reviews');

  const { items: pledges, addCard, removeCard } = useCanvasCardList({
    propKey: 'pledges',
    resolvedProps: props,
    defaultItems: DEFAULT_PLEDGES,
    newItemTemplate: NEW_PLEDGE,
  });

  const partners = String(partnersRibbon || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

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
        {/* Tiêu đề */}
        <ScrollReveal direction="up" className="max-w-3xl space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </h2>
        </ScrollReveal>

        {/* Cột trái: Hộ Chiếu An Toàn VSATTP (5 cột) | Cột phải: Lưới 2x2 Bảo Chứng Minh Bạch (7 cột) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <HoverLiftCard
              className="agy-featured-shimmer group flex h-full flex-col justify-between rounded-3xl p-7 shadow-2xl sm:p-8"
              style={{
                backgroundColor: theme.featuredCardBgColor,
                color: theme.featuredCardTextColor,
                '--featured-glow': theme.featuredPriceColor,
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="agy-icon-micro flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    <Award className="h-6 w-6" />
                  </span>
                  {certCode && (
                    <div
                      className="text-[11px] font-extrabold uppercase tracking-wider"
                      style={{ color: theme.featuredPriceColor }}
                    >
                      {certCode}
                    </div>
                  )}
                </div>

                {certTitle && (
                  <h3
                    className="font-serif text-2xl font-bold leading-snug"
                    style={{ color: theme.featuredCardTitleColor }}
                  >
                    {certTitle}
                  </h3>
                )}

                {certDesc && <p className="text-sm leading-relaxed">{certDesc}</p>}
              </div>

              {managerHotline && (
                <div
                  className="mt-7 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/5 p-4"
                >
                  <div>
                    <div className="text-[11px] font-semibold opacity-80">{managerHotlineLabel}</div>
                    <div
                      className="mt-0.5 text-base font-black"
                      style={{ color: theme.featuredPriceColor }}
                    >
                      {managerHotline}
                    </div>
                  </div>
                  <ShineButton
                    href={`tel:${String(managerHotline).replace(/\s+/g, '')}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl no-underline"
                    style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                    aria-label="Gọi Quản lý Chất lượng"
                  >
                    <PhoneCall className="h-4 w-4" />
                  </ShineButton>
                </div>
              )}
            </HoverLiftCard>
          </ScrollReveal>

          {/* 4 Thẻ Cam Kết Bảo Vệ Thực Khách */}
          <div className="lg:col-span-7">
            <StaggerContainer stagger={0.09} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pledges.map((item, idx) => (
                <StaggerItem key={idx} className="h-full">
                  <HoverLiftCard
                    className="group relative flex h-full flex-col justify-between rounded-3xl border p-6 shadow-sm"
                    style={{
                      backgroundColor: theme.cardBgColor,
                      borderColor: theme.cardBorderColor,
                    }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá cam kết "${item.title || idx + 1}"`}
                      onClick={() => removeCard(idx)}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[11px] font-black uppercase tracking-wider"
                          style={{ color: theme.priceColor }}
                        >
                          {item.code}
                        </span>
                        <CheckCircle2 className="agy-icon-micro h-4 w-4" style={{ color: theme.accentColor }} />
                      </div>
                      <h3
                        className="mt-2.5 text-base font-extrabold"
                        style={{ color: theme.cardTitleColor }}
                      >
                        {item.title}
                      </h3>
                      {item.desc && (
                        <p
                          className="mt-2 text-xs leading-relaxed sm:text-sm"
                          style={{ color: theme.cardTextColor }}
                        >
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <CanvasAddCardBar
              label="Thêm thẻ cam kết chất lượng"
              isEmpty={pledges.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </div>
        </div>

        {/* Dải Chứng Nhận Nguồn Cung Ứng Liên Kết */}
        {partners.length > 0 && (
          <StaggerContainer
            stagger={0.07}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-3.5"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            {partners.map((partner, pIdx) => (
              <StaggerItem
                key={pIdx}
                className="flex items-center gap-2 text-xs font-bold"
                style={{ color: theme.cardTitleColor }}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                <span>{partner}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
