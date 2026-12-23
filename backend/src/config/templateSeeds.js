/**
 * Hệ thống Mẫu Website Mặc định (is_system = true) nạp tự động vào MySQL khi khởi động Backend.
 * Bao gồm 12 Mẫu Nhà Hàng Chuyên Nghiệp (Mẫu 01 -> Mẫu 12, ánh xạ 1-1 đủ 12 Hero Banner & 12 Thực Đơn React)
 * và 2 Mẫu Đa Ngành (Salon & Spa, Doanh nghiệp & Agency).
 */
export const SYSTEM_TEMPLATES_SEED = [
  {
    "id": "preset_bistro_classic",
    "name": "Mẫu 01 · Bistro Âu & Steakhouse Cổ Điển",
    "description": "Phong cách Parisian Steakhouse cổ điển, bò ủ khô & hầm vang Pháp.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#9F1239",
      "secondaryColor": "#1C1014",
      "fontFamily": "Georgia",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#FFFDF9",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navdoublebar_1",
              "node_bannerwoodfire_2",
              "node_aboutsplitstory_3",
              "node_menuwoodfire_4",
              "node_highlightfeatures3_5",
              "node_pricingsetmenu3_6",
              "node_mosaic5_7",
              "node_trustfaqaccordion_8",
              "node_bookingtableform_9",
              "node_newsevents3_10",
              "node_footermulticolumn_11"
            ]
          },
          "node_navdoublebar_1": {
            "id": "node_navdoublebar_1",
            "type": "NavDoubleBar",
            "parentId": "root",
            "props": {
              "openHours": "Phục vụ Trưa 11:00 – 14:30 · Tối 17:30 – 22:30 (T2 – CN)",
              "addressText": "{{business.address}}",
              "hotline": "{{business.phone}}",
              "brandName": "{{business.name}}",
              "logoUrl": "{{business.logo_url}}",
              "menuItems": [
                {
                  "label": "Câu chuyện",
                  "href": "#about"
                },
                {
                  "label": "Steak & Món Âu",
                  "href": "#menu"
                },
                {
                  "label": "Chuẩn Bếp",
                  "href": "#highlights"
                },
                {
                  "label": "Set Menu",
                  "href": "#pricing"
                },
                {
                  "label": "Không gian",
                  "href": "#gallery"
                },
                {
                  "label": "Sự kiện",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn Steakhouse",
              "ctaHref": "#booking",
              "topBarBg": "#1C1014",
              "topBarTextColor": "#F5ECEB",
              "backgroundColor": "#FFFDF9",
              "textColor": "#1C1917",
              "accentColor": "#9F1239"
            },
            "childrenIds": []
          },
          "node_bannerwoodfire_2": {
            "id": "node_bannerwoodfire_2",
            "type": "BannerWoodFire",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "TỦ Ủ ĐÁ MUỐI 35 NGÀY • HẦM VANG BORDEAUX",
              "titleLine1": "Nghệ Thuật Steak",
              "titleAccent": "Ủ Khô Lửa Gỗ Sồi",
              "titleLine3": "& Vang Pháp.",
              "subtitle": "Thăn bò Black Angus ủ khô 35 ngày nướng lửa gỗ sồi cùng hơn 90 nhãn vang Bordeaux.",
              "primaryCtaLabel": "Đặt bàn tối nay",
              "secondaryCtaLabel": "Xem thực đơn Steak",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1300&q=85",
              "tempValue": "493°C / 920°F",
              "tempLabel": "Lõi Than Gỗ Sồi Trắng & Thảo Mộc",
              "cutOriginTitle": "Bò Ủ Khô Đá Muối 35 Ngày",
              "cutOriginMeta": "USDA Prime Black Angus & Sườn Cừu Pháp",
              "hearthFooterLeft": "Quầy Lửa Gỗ Sồi & Phòng Salon VIP",
              "hearthFooterRight": "Trưa 11:00 – 14:30 • Tối 17:30 – 22:30",
              "backgroundColor": "#1C1014",
              "textColor": "#FFFDF9",
              "accentColor": "#E11D48",
              "menuPreview": [
                {
                  "name": "45-Day Dry-Aged Bone-In Ribeye (650g)",
                  "price": "$92",
                  "desc": "Seared over seasoned white oak & Binchotan embers, smoked bone marrow butter, roasted garlic"
                },
                {
                  "name": "A5 Miyazaki Striploin & Tare Glaze",
                  "price": "$128",
                  "desc": "Charcoal-kissed Japanese Wagyu, aged black garlic jus, charred king oyster mushrooms"
                },
                {
                  "name": "Wood-Hearth Porterhouse for Two (1.1kg)",
                  "price": "$164",
                  "desc": "Tableside carving over warm cast-iron,chimichurri verde, triple-cooked beef tallow potatoes"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutsplitstory_3": {
            "id": "node_aboutsplitstory_3",
            "type": "AboutSplitStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "DI SẢN BISTRO CHÂU ÂU",
              "heading": "Hơn một thập kỷ giữ lửa nghệ thuật Brasserie & Tủ ủ thịt Dry-Aged",
              "paragraph1": "Khởi nguồn từ niềm đam mê với những quán Bistro ấm cúng tại Lyon và Paris, {{business.name}} mang đến trải nghiệm ẩm thực Âu cổ điển chuẩn mực — nơi từng thớ thịt bò vân cẩm thạch được ủ khô cùng đá muối Himalaya suốt 35 ngày.",
              "paragraph2": "Dưới ánh đèn đồng ấm áp và tiếng nhạc Chanson dịu nhẹ, mỗi bàn ăn được chăm chút từ chiếc khăn trải bàn trắng tinh, ly pha lê Riedel đến nước sốt Jus hầm xương bê suốt 36 giờ.",
              "imageUrl": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
              "badgeValue": "35 Ngày",
              "badgeLabel": "Tủ ủ khô Dry-Aged",
              "facts": [
                {
                  "text": "100% Bò Black Angus & Wagyu nhập khẩu chính ngạch kiểm soát nhiệt độ 2°C"
                },
                {
                  "text": "Nướng trên than gỗ sồi & thảo mộc tươi Rosemary giữ trọn độ mọng Medium Rare"
                },
                {
                  "text": "Hầm rượu vang hơn 90 nhãn Pháp – Ý – Chile tư vấn ghép món tại bàn"
                }
              ],
              "ctaLabel": "Giữ bàn khu vực Bistro",
              "ctaHref": "#booking",
              "founderName": "Chef Laurent & Minh Tuấn",
              "founderRole": "Đồng sáng lập & Bếp trưởng Điều hành",
              "accentColor": "#9F1239",
              "backgroundColor": "#FFFDF9",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_highlightfeatures3_5": {
            "id": "node_highlightfeatures3_5",
            "type": "HighlightFeatures3",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "heading": "Ba Chuẩn Mực Tạo Nên Đẳng Cấp Bistro Tại {{business.name}}",
              "cards": [
                {
                  "title": "Tủ Ủ Thịt Đá Muối Himalaya 2°C",
                  "desc": "Quá trình Dry-Aging tự nhiên làm mềm sợi cơ và cô đọng vị ngọt umami đặc trưng mà thịt tươi thông thường không có được."
                },
                {
                  "title": "Nước Sốt Nấu Chậm Chuẩn Pháp",
                  "desc": "Từ sốt tiêu xanh Phú Quốc, sốt nấm Morilles đến sốt rượu vang đỏ Bordelaise đều được ninh thủ công hoàn toàn từ nguyên liệu thật."
                },
                {
                  "title": "Ghép Rượu Vang Theo Từng Thớ Thịt",
                  "desc": "Sommelier gợi ý dòng Cabernet Sauvignon, Syrah hay Pinot Noir theo đúng phần cắt và độ chín Steak quý khách lựa chọn."
                }
              ],
              "accentColor": "#9F1239",
              "backgroundColor": "#FFFDF9",
              "textColor": "#1C1917",
              "cardBgColor": "#FAF3E8"
            },
            "childrenIds": []
          },
          "node_pricingsetmenu3_6": {
            "id": "node_pricingsetmenu3_6",
            "type": "PricingSetMenu3",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Thực Đơn Set Menu Trưa & Bàn Tiệc Đôi Tại {{business.name}}",
              "subheading": "Thiết kế cân bằng từ khai vị, món chính Steak đến tráng miệng — tiết kiệm tới 20% so với gọi món lẻ.",
              "tiers": [
                {
                  "name": "Parisian Business Lunch",
                  "price": "365.000đ",
                  "unit": "/ khách",
                  "items": "Súp hành tây Pháp hoặc Salad Caesar | Striploin Steak 180g hoặc Cá hồi áp chảo | Panna Cotta & Espresso nóng",
                  "featured": false
                },
                {
                  "name": "Bordeaux Romantic Couple",
                  "price": "1.390.000đ",
                  "unit": "/ 2 khách",
                  "items": "Gan ngỗng áp chảo & Salad Burrata | Ribeye Dry-Aged 300g + Sườn cừu Pháp | 02 Ly vang đỏ Bordeaux | Bánh Lava Chocolate & Nến hoa bàn tiệc",
                  "featured": true
                },
                {
                  "name": "Tomahawk Royal Feast",
                  "price": "2.850.000đ",
                  "unit": "/ 3–4 khách",
                  "items": "Khay nguội Cold Cuts & Phô mai Âu | Nguyên tảng Tomahawk 1.1kg đốt rượu tại bàn | Mỳ Ý nấm Truffle | 01 Chai vang Pháp Grand Vin",
                  "featured": false
                }
              ],
              "accentColor": "#9F1239",
              "backgroundColor": "#FAF3E8",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF",
              "featuredCardBgColor": "#1C1014"
            },
            "childrenIds": []
          },
          "node_mosaic5_7": {
            "id": "node_mosaic5_7",
            "type": "Mosaic5",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Không Gian Ánh Đèn Đồng & Bếp Lửa {{business.name}}",
              "subheading": "Ấm cúng cho buổi hẹn hò kỷ niệm, lịch thiệp cho những bữa trưa tiếp đón đối tác.",
              "images": [
                {
                  "url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
                  "caption": "Thăn lưng Ribeye nướng lửa gỗ sồi"
                },
                {
                  "url": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
                  "caption": "Hầm rượu vang Pháp – Ý 14°C"
                },
                {
                  "url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
                  "caption": "Old Fashioned & Aperitif Cocktail"
                },
                {
                  "url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80",
                  "caption": "Trình diễn cắt Tomahawk tại bàn"
                },
                {
                  "url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
                  "caption": "Góc bàn đôi ánh nến riêng tư"
                }
              ],
              "gap": 16,
              "borderRadius": 18,
              "rowHeight": 215,
              "backgroundColor": "#FFFDF9",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_trustfaqaccordion_8": {
            "id": "node_trustfaqaccordion_8",
            "type": "TrustFaqAccordion",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "heading": "Giải Đáp Nhanh Trước Khi Đặt Bàn Tại {{business.name}}",
              "faqs": [
                {
                  "q": "Nhà hàng gợi ý độ chín Steak nào ngon nhất cho thịt ủ khô Dry-Aged?",
                  "a": "Bếp trưởng khuyến nghị độ chín Medium Rare (55–57°C) để lớp mỡ vân cẩm thạch vừa tan chảy, giữ trọn độ mềm mọng và hương bơ hạt dẻ tự nhiên."
                },
                {
                  "q": "Đặt bàn kỷ niệm ngày cưới hoặc sinh nhật có được trang trí miễn phí không?",
                  "a": "Khi đặt trước Set Couple hoặc ghi chú dịp kỷ niệm qua {{business.phone}}, nhà hàng miễn phí bài trí nến, cánh hoa hồng tươi và tặng thiệp viết tay trên bàn."
                },
                {
                  "q": "Phí mang rượu vang cá nhân (Corkage Fee) được áp dụng thế nào?",
                  "a": "Phí phục vụ Decanter & ly pha lê Riedel là 250.000đ/chai; miễn phí hoàn toàn khi quý khách gọi từ 01 chai vang bất kỳ trong hầm vang của {{business.name}}."
                },
                {
                  "q": "Nhà hàng có phòng riêng tiếp khách và chỗ đỗ xe ô tô không?",
                  "a": "Chúng tôi có 03 phòng Salon riêng (8–24 khách) và khu vực đỗ ô tô có nhân viên hướng dẫn ngay trước sảnh {{business.address}}."
                }
              ],
              "accentColor": "#9F1239",
              "backgroundColor": "#FAF3E8",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_bookingtableform_9": {
            "id": "node_bookingtableform_9",
            "type": "BookingTableForm",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Giữ Bàn Đẹp Tại {{business.name}}",
              "subheading": "Điền thông tin để lễ tân chuẩn bị góc ngồi ưng ý & ghi chú độ chín Steak/dịp kỷ niệm của bạn — hoặc gọi {{business.phone}}.",
              "submitLabel": "Xác Nhận Đặt Bàn Bistro",
              "accentColor": "#9F1239",
              "backgroundColor": "#FFFDF9",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_newsevents3_10": {
            "id": "node_newsevents3_10",
            "type": "NewsEvents3",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "BẢN TIN BISTRO & RƯỢU VANG",
              "heading": "Đêm Nhạc & Sự Kiện Mùa Mới Tại {{business.name}}",
              "subheading": "Những buổi tối Chanson Pháp, khui mẻ thịt Dry-Aged mới và ưu đãi rượu vang hàng tuần.",
              "posts": [
                {
                  "category": "Đêm Nhạc Live",
                  "date": "Thứ Sáu & Thứ Bảy · 19:30 – 22:00",
                  "venue": "Sảnh Ánh Nến & Wine Bar",
                  "title": "Đêm Nhạc Jazz Acoustic & Rượu Vang Không Giới Hạn",
                  "excerpt": "Thưởng thức giai điệu Saxophone và Piano lãng mạn trực tiếp cùng danh mục vang Pháp tuyển chọn theo ly hoặc chai.",
                  "perk": "Ưu đãi: Mua 1 tặng 1 vang Pháp nhập khẩu cho bàn đặt trước 18:00",
                  "details": "Chương trình biểu diễn 2 set nhạc sống (19:30 & 20:45) không phụ thu vé vào cửa. Sommelier tư vấn pairing miễn phí cùng thực đơn đồ nguội Cold Cuts & Hải sản nướng.",
                  "img": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Thực Đơn Mùa Mới",
                  "date": "Phục vụ hàng ngày · Trưa & Tối",
                  "venue": "Toàn bộ hệ thống nhà hàng",
                  "title": "Ra Mắt Bộ Sưu Tập Hải Sản Nướng Thảo Mộc Địa Trung Hải",
                  "excerpt": "Sự kết hợp tươi mát từ dầu ô-liu nguyên chất ép lạnh, chanh vàng Sorrento, hương thảo tươi và hải sản đánh bắt trong ngày.",
                  "perk": "Đặc quyền: Giảm 15% khi gọi combo từ 3 món thuộc bộ sưu tập mùa mới",
                  "details": "Bao gồm 08 món mới tiêu biểu: Bạch tuộc nướng than sồi sốt Pesto, Cá chẽm biển đút lò muối thảo mộc và Tôm hùm bông nướng bơ chanh tỏi đen.",
                  "img": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Góc Bếp Trưởng",
                  "date": "Chuyên đề Ẩm thực · Cuối tuần",
                  "venue": "Quầy Bếp Mở Lửa Than",
                  "title": "Bí Quyết Ủ Khô Dry-Aged & Chọn Độ Chín Steak Hoàn Hảo",
                  "excerpt": "Khám phá sự khác biệt tinh tế giữa Rare, Medium Rare và Medium cho từng phần thăn bò Wagyu vân cẩm thạch.",
                  "perk": "Trải nghiệm: Bếp trưởng trực tiếp cắt & đốt rượu Flambé tại bàn",
                  "details": "Thịt bò được ủ khô 28–35 ngày trong tủ kiểm soát độ ẩm 80% và muối hồng Himalaya, sau đó nướng trên than trắng Binchotan khóa trọn vị ngọt mọng.",
                  "img": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn tham dự",
              "ctaHref": "#booking",
              "accentColor": "#9F1239",
              "backgroundColor": "#FAF3E8",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footermulticolumn_11": {
            "id": "node_footermulticolumn_11",
            "type": "FooterMultiColumn",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "aboutText": "European Bistro & Dry-Aged Steakhouse — Nơi nghệ thuật nướng lửa gỗ sồi gặp gỡ tinh hoa vang Pháp cổ điển.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "Trưa 11:00 – 14:30 | Tối 17:30 – 22:30 (Tất cả các ngày)",
              "copyright": "© 2026 {{business.name}} Bistro & Steakhouse. Bảo lưu mọi quyền.",
              "backgroundColor": "#1C1014",
              "accentColor": "#F59E0B",
              "textColor": "#F5ECEB"
            },
            "childrenIds": []
          },
          "node_menuwoodfire_4": {
            "id": "node_menuwoodfire_4",
            "type": "MenuWoodFire",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỰC ĐƠN STEAK & BISTRO LỬA GỖ SỒI 420°C",
              "heading": "Tuyệt Phẩm Thịt Ủ Khô & Nướng Lửa Hồng Tại {{business.name}}",
              "subheading": "Chạm vào từng phần thịt bên trái để xem cận cảnh độ vân mỡ, trọng lượng cắt tay và cấp độ chín khuyến nghị.",
              "cuts": [
                {
                  "name": "Ribeye Dry-Aged 35 Ngày",
                  "weight": "300g · Cắt dày 3.5cm",
                  "doneness": "Medium Rare · 55°C",
                  "smokeWood": "Than Gỗ Sồi Đỏ & Bơ Tỏi Đen",
                  "price": "790.000đ",
                  "desc": "Thăn lưng bò Black Angus ủ khô đậm vị hạt dẻ, nướng than sồi đỏ dùng kèm khoai tây nghiền nấm Truffle.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Tomahawk Steak Lửa Hồng Đốt Rượu Cognac",
                  "weight": "1.1 kg · Phục vụ 2–3 khách",
                  "doneness": "Medium Rare · 56°C",
                  "smokeWood": "Gỗ Sồi Đỏ & Lá Hương Thảo",
                  "price": "1.890.000đ",
                  "desc": "Cắt và đốt rượu Cognac trực tiếp tại bàn, kèm măng tây xanh nướng, tỏi nguyên củ & 3 loại sốt nấu chậm.",
                  "image": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Sườn Cừu Pháp Nướng Khói Hương Thảo",
                  "weight": "360g · 4 Dẻ sườn non",
                  "doneness": "Medium · 58°C",
                  "smokeWood": "Củi Nhãn & Lá Xạ Hương",
                  "price": "650.000đ",
                  "desc": "Sườn cừu non ướp lá Rosemary, dầu ô-liu ép lạnh và rưới sốt vang đỏ Bordeaux cô đặc.",
                  "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Cá Hồi Na Uy Áp Chảo Giòn Da Sốt Bơ Chanh",
                  "weight": "240g · Phi lê tươi",
                  "doneness": "Medium · Giòn da mọng thịt",
                  "smokeWood": "Ván Gỗ Tuyết Tùng",
                  "price": "395.000đ",
                  "desc": "Phi lê cá hồi giòn da dùng kèm đậu Hà Lan nghiền mịn, nụ bạch hoa và sốt Beurre Blanc.",
                  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn thưởng thức Steak",
              "ctaHref": "#booking",
              "backgroundColor": "#16110F",
              "textColor": "#FAF5F0",
              "accentColor": "#EA580C",
              "cardBgColor": "#221A17"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_fine_dining",
    "name": "Mẫu 02 · Fine Dining & Wine Lounge Thượng Lưu",
    "description": "Không gian đêm tiệc thượng lưu sắc đen Obsidian & vang Grand Cru.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#F59E0B",
      "secondaryColor": "#090D16",
      "fontFamily": "Georgia",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#090D16",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navfloatingpill_1",
              "node_bannerfinedining_2",
              "node_aboutfullbleedstory_3",
              "node_menufinedining_4",
              "node_highlightchefstory_5",
              "node_pricingprivateevent_6",
              "node_galleryfilmstrip_7",
              "node_trustawardspress_8",
              "node_bookingvipbanner_9",
              "node_newseventschedule_10",
              "node_footerluxurycentered_11"
            ]
          },
          "node_navfloatingpill_1": {
            "id": "node_navfloatingpill_1",
            "type": "NavFloatingPill",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "tagline": "HAUTE CUISINE & GRAND CRU CELLAR",
              "leftMenu": [
                {
                  "label": "Tuyên ngôn",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn tối",
                  "href": "#menu"
                },
                {
                  "label": "Bếp trưởng",
                  "href": "#highlights"
                }
              ],
              "rightMenu": [
                {
                  "label": "Phòng tiệc VIP",
                  "href": "#pricing"
                },
                {
                  "label": "Kiến trúc",
                  "href": "#gallery"
                },
                {
                  "label": "Đêm nhạc",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Giữ Bàn VIP",
              "ctaHref": "#booking",
              "textColor": "#F8FAFC",
              "wrapperBg": "#090D16",
              "pillBg": "#131B2E",
              "accentColor": "#F59E0B"
            },
            "childrenIds": []
          },
          "node_bannerfinedining_2": {
            "id": "node_bannerfinedining_2",
            "type": "BannerFineDining",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "DEGUSTATION 7 MÓN • GRAND CRU LOUNGE",
              "titleLine1": "Đêm Tiệc Ánh Nến &",
              "titleAccent": "Giao Hưởng Vị Giác",
              "titleLine3": "Thượng Lưu.",
              "subtitle": "Thực đơn Degustation chế tác thủ công cùng hơn 160 nhãn rượu vang Grand Cru quý hiếm.",
              "primaryCtaLabel": "Đặt bàn VIP",
              "secondaryCtaLabel": "Xem thực đơn tối",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
              "backdropImage": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
              "plaqueLabel": "CHƯƠNG IV • TUYỆT PHẨM BẾP TRƯỞNG",
              "plaqueDish": "Thăn Nội Wagyu A5 Kagoshima & Nấm Truffle Đen",
              "plaquePairing": "Sommelier Ghép Vang • Grand Cru Classé",
              "footerLeft": "{{business.address}}",
              "footerCenter": "Michelin Selected • Fine Dining",
              "footerRight": "Đón khách tối • 17:30 – 23:00",
              "backgroundColor": "#090D16",
              "textColor": "#F8F5EE",
              "accentColor": "#D4AF37",
              "menuPreview": [
                {
                  "name": "Canard Laqué & Truffe Noire",
                  "price": "€115",
                  "desc": "Dry-aged Challans duck, Périgord black truffle jus, parsnip silk"
                },
                {
                  "name": "Homard Bleu de Bretagne",
                  "price": "€135",
                  "desc": "Poached Brittany blue lobster, champagne sabayon, Oscietra caviar"
                },
                {
                  "name": "Soufflé Grand Marnier 24K",
                  "price": "€48",
                  "desc": "Caramelized citrus soufflé, 24k gold leaf, aged Grande Champagne cognac"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutfullbleedstory_3": {
            "id": "node_aboutfullbleedstory_3",
            "type": "AboutFullBleedStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "TUYÊN NGÔN MỸ VỊ ĐƯƠNG ĐẠI",
              "heading": "Mỗi đĩa thức ăn là một chương nghệ thuật chỉ diễn ra một lần trong đêm",
              "quote": "Chúng tôi tôn trọng nhịp điệu của bốn mùa. Từng giọt sốt cô đặc, từng nhành thảo mộc vi lượng và độ thở chuẩn xác của ly vang lâu năm đều hướng tới khoảnh khắc thăng hoa trọn vẹn trên bàn tiệc của bạn.",
              "founderName": "Chef Henri Vũ",
              "founderRole": "Giám đốc Ẩm thực & Master Sommelier",
              "backgroundImage": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1800&q=80",
              "primaryCtaLabel": "Thưởng lãm thực đơn tối",
              "primaryCtaHref": "#menu",
              "secondaryCtaLabel": "Liên hệ Quản gia VIP",
              "secondaryCtaHref": "#booking",
              "stats": [
                {
                  "value": "160+",
                  "label": "Nhãn Vang Grand Cru"
                },
                {
                  "value": "07 Món",
                  "label": "Hành Trình Degustation"
                },
                {
                  "value": "18 Bàn",
                  "label": "Giới Hạn Phục Vụ Mỗi Tối"
                }
              ],
              "accentColor": "#F59E0B",
              "backgroundColor": "#0E1422",
              "textColor": "#F8FAFC"
            },
            "childrenIds": []
          },
          "node_highlightchefstory_5": {
            "id": "node_highlightchefstory_5",
            "type": "HighlightChefStory",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "NGƯỜI DẪN DẮT GIAN BẾP ĐÊM",
              "heading": "Sự Chính Xác Của Kỹ Thuật Pháp Gặp Gỡ Cảm Hứng Bản Địa Đương Đại",
              "story": "Sau 14 năm tu nghiệp tại các gian bếp đạt sao Michelin ở Lyon và Singapore, Bếp trưởng Điều hành kiến tạo nên căn bếp {{business.name}} với kỷ luật tuyệt đối về nhiệt độ và sự tinh giản đầy chất thơ trên từng chiếc đĩa sứ xương.",
              "quote": "“Sự xa xỉ đích thực của Fine Dining nằm ở cảm giác riêng tư, nhịp lên món vừa vặn với cuộc trò chuyện và dư vị còn đọng mãi khi ánh nến đã tàn.”",
              "chefName": "Chef Henri Vũ — Executive Chef & Culinary Director",
              "chefImage": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80",
              "accentColor": "#F59E0B",
              "backgroundColor": "#090D16",
              "textColor": "#F8FAFC",
              "cardBgColor": "#131B2E"
            },
            "childrenIds": []
          },
          "node_pricingprivateevent_6": {
            "id": "node_pricingprivateevent_6",
            "type": "PricingPrivateEvent",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Private Dining Salon — Phòng Tiệc Khép Kín & Tiệc Ký Kết Thượng Lưu",
              "description": "Sở hữu không gian Private Salon cách âm tuyệt đối sức chứa 08 – 40 thượng khách tại {{business.name}}, có lối đi VIP riêng, Quản gia phục vụ 1:1 và thực đơn in tên khách mời.",
              "startingPrice": "Từ 1.650.000đ / Thượng Khách (Trọn gói Set Âu & Vang khai tiệc)",
              "ctaLabel": "Đặt lịch Private Salon: {{business.phone}}",
              "eventImage": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80",
              "accentColor": "#F59E0B",
              "backgroundColor": "#131B2E",
              "textColor": "#F8FAFC"
            },
            "childrenIds": []
          },
          "node_galleryfilmstrip_7": {
            "id": "node_galleryfilmstrip_7",
            "type": "GalleryFilmstrip",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Kiến Trúc Vòm Cổ Điển & Ánh Sáng Nghệ Thuật Tại {{business.name}}",
              "frames": [
                {
                  "url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
                  "cap": "Sảnh Fine Dining dưới ánh đèn chùm pha lê ấm"
                },
                {
                  "url": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
                  "cap": "Hầm bảo quản rượu vang Grand Cru tiêu chuẩn 14°C"
                },
                {
                  "url": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
                  "cap": "Quầy Bespoke Cocktail & Cigar Lounge riêng biệt"
                }
              ],
              "backgroundColor": "#090D16",
              "textColor": "#F8FAFC",
              "accentColor": "#F59E0B",
              "cardBorderColor": "rgba(245, 158, 11, 0.35)"
            },
            "childrenIds": []
          },
          "node_trustawardspress_8": {
            "id": "node_trustawardspress_8",
            "type": "TrustAwardsPress",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "BẢO CHỨNG DANH GIÁ",
              "heading": "{{business.name}} Trên Bản Đồ Ẩm Thực Cao Cấp Quốc Tế",
              "awards": [
                {
                  "title": "Michelin Selected 2025 – 2026"
                },
                {
                  "title": "Wine Spectator Award of Excellence"
                },
                {
                  "title": "Tatler Best Fine Dining Tables"
                },
                {
                  "title": "TripAdvisor Travelers’ Choice Best of the Best"
                }
              ],
              "accentColor": "#F59E0B",
              "backgroundColor": "#131B2E",
              "textColor": "#F8FAFC",
              "cardBgColor": "#1A243B"
            },
            "childrenIds": []
          },
          "node_bookingvipbanner_9": {
            "id": "node_bookingvipbanner_9",
            "type": "BookingVipBanner",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "promoTag": "ĐẶC QUYỀN ĐẶT BÀN TRƯỚC · TẶNG CHAMPAGNE CHÀO MỪNG & BÀN ÁNH NẾN",
              "heading": "Liên Hệ Concierge Để Giữ Bàn Đôi Hoặc Phòng Private Salon Tối Nay",
              "subtext": "Phục vụ giới hạn số bàn mỗi tối nhằm đảm bảo trải nghiệm hoàn mỹ nhất tại {{business.name}}.",
              "phoneText": "{{business.phone}}",
              "backgroundColor": "#1A243B",
              "accentColor": "#F59E0B",
              "textColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_newseventschedule_10": {
            "id": "node_newseventschedule_10",
            "type": "NewsEventSchedule",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "LỊCH DẠ TIỆC & ĐÊM NHẠC THÍNH PHÒNG",
              "heading": "Chuỗi Đêm Nhạc Jazz, Violin & Thử Vang Chuyên Đề Tại {{business.name}}",
              "subheading": "Đặt chỗ sớm qua {{business.phone}} để giữ bàn trực diện sân khấu Piano & Cello mà không phụ thu phí âm nhạc.",
              "events": [
                {
                  "day": "20",
                  "month": "TH12",
                  "weekday": "THỨ SÁU",
                  "time": "19:30 – 22:00",
                  "tag": "Live Acoustic & Jazz",
                  "venue": "Sảnh Ánh Nến & Sân Vườn",
                  "host": "Ban nhạc Saxophone & Violin khách mời",
                  "seatStatus": "Còn 06 bàn đẹp",
                  "title": "Đêm Nhạc Jazz & Violin Dưới Ánh Nến",
                  "desc": "Hòa mình vào giai điệu lãng mạn trực tiếp cùng thực đơn nướng than Binchotan và rượu vang Pháp.",
                  "perk": "Miễn phụ thu âm nhạc · Tặng 01 ly vang đỏ cho bàn đặt trước từ 02 khách",
                  "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80"
                },
                {
                  "day": "24",
                  "month": "TH12",
                  "weekday": "THỨ BA",
                  "time": "18:00 – 23:00",
                  "tag": "Festive Gala Dinner",
                  "venue": "Toàn bộ Sảnh Chính & Phòng VIP",
                  "host": "Bếp trưởng Điều hành & Sommelier",
                  "seatStatus": "Sắp kín chỗ",
                  "title": "Dạ Tiệc Giáng Sinh Ấm Áp & Thực Đơn Âu 6 Món Đặc Biệt",
                  "desc": "Set Menu lễ hội thượng hạng kết hợp Tôm hùm bông, Bò Wagyu và tráng miệng khúc cây thủ công.",
                  "perk": "Tặng thiệp chúc mừng in tên riêng, ảnh chụp lấy liền & quà Giáng sinh tại bàn",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80"
                },
                {
                  "day": "31",
                  "month": "TH12",
                  "weekday": "GIAO THỪA",
                  "time": "20:00 – 00:30",
                  "tag": "Countdown Party",
                  "venue": "Rooftop Sân Thượng & Wine Bar",
                  "host": "Live Band & DJ Lounge",
                  "seatStatus": "Đang mở đặt sớm",
                  "title": "Tiệc Đếm Ngược Chào Năm Mới & Nghi Thức Champagne Toast",
                  "desc": "Không gian thoáng đãng ngắm pháo hoa, tiệc Canapé hải sản tươi sống và hòa tấu nhạc sống sôi động.",
                  "perk": "Tặng mỗi thực khách 01 ly Champagne Pháp nâng ly thời khắc 00:00",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80"
                }
              ],
              "ctaLabel": "Giữ Bàn Đêm Nhạc",
              "ctaHref": "#booking",
              "accentColor": "#F59E0B",
              "backgroundColor": "#090D16",
              "textColor": "#F8FAFC",
              "cardBgColor": "#131B2E"
            },
            "childrenIds": []
          },
          "node_footerluxurycentered_11": {
            "id": "node_footerluxurycentered_11",
            "type": "FooterLuxuryCentered",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "ctaEyebrow": "RESERVATIONS & CONCIERGE",
              "ctaHeading": "Hẹn Gặp Quý Khách Trong Đêm Tiệc Tinh Tế Tại {{business.name}}",
              "ctaButtonLabel": "Đặt Bàn Ngay Tối Nay",
              "ctaButtonHref": "#booking",
              "brandName": "{{business.name}}",
              "brandTagline": "HAUTE CUISINE · GRAND CRU CELLAR · PRIVATE SALONS",
              "address": "{{business.address}}",
              "openHours": "Đón khách bữa tối: 17:30 – 23:30 (Dress code: Smart Elegant)",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "copyright": "© 2026 {{business.name}} Fine Dining & Wine Lounge. Bảo lưu mọi quyền.",
              "backgroundColor": "#05080F",
              "textColor": "#E2E8F0",
              "accentColor": "#F59E0B"
            },
            "childrenIds": []
          },
          "node_menufinedining_4": {
            "id": "node_menufinedining_4",
            "type": "MenuFineDining",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "MENU DÉGUSTATION · GIAO HƯỞNG 5 CHƯƠNG",
              "heading": "Thực Đơn Đêm Tiệc & Danh Mục Rượu Vang Tuyển Chọn",
              "subheading": "Di chuột hoặc chạm vào từng chương món để chiêm ngưỡng nghệ thuật trình bày và gợi ý ghép rượu vang từ Sommelier.",
              "courses": [
                {
                  "courseCode": "Course I · Amuse-Bouche",
                  "name": "Trứng Cá Tầm Caviar & Sò Điệp Hokkaido Tươi",
                  "price": "590.000đ",
                  "pairing": "Dom Pérignon Vintage Brut · 8°C",
                  "desc": "Sò điệp sống thái lát mỏng, bọt kem súp lơ trắng và Caviar Oscietra ướp lạnh.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "courseCode": "Course II · Entrée Chaude",
                  "name": "Gan Ngỗng Pháp Áp Chảo & Sung Tươi Rượu Port",
                  "price": "480.000đ",
                  "pairing": "Château d’Yquem Sauternes · 10°C",
                  "desc": "Gan ngỗng Rougie béo mịn trên bánh Brioche nướng bơ Pháp và sốt rượu vang ngọt.",
                  "image": "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "courseCode": "Course III · Poisson de Mer",
                  "name": "Cá Tuyết Bắc Cực Nấu Chậm Bơ Nghệ Tây Saffron",
                  "price": "920.000đ",
                  "pairing": "Chablis Grand Cru Les Clos · 11°C",
                  "desc": "Thịt cá trắng ngần mềm tan quyện sốt Champagne Saffron và măng tây trắng châu Âu.",
                  "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "courseCode": "Course IV · Pièce de Résistance",
                  "name": "Thăn Nội Bò Wagyu A5 Kagoshima & Nấm Truffle Đen",
                  "price": "1.650.000đ",
                  "pairing": "Pauillac Grand Cru Classé · 16°C",
                  "desc": "Nướng than Binchotan hồng đào, bào nấm Truffle tươi tại bàn cùng sốt Périgueux.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "courseCode": "Course V · Grand Dessert",
                  "name": "Quả Cầu Vàng Valrhona 72% & Rượu Grand Marnier",
                  "price": "290.000đ",
                  "pairing": "Taylor’s 20 Year Old Tawny Port · 14°C",
                  "desc": "Rưới sốt chocolate nóng chảy mở lớp nhân mousse hạt phỉ và kem cam cháy.",
                  "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "sommelierNote": "Liên hệ Sommelier qua {{business.phone}} để mở thở rượu (Decant) các chai vang niên vụ cổ trước 90 phút.",
              "ctaLabel": "Đặt bàn thưởng thức Tasting",
              "ctaHref": "#booking",
              "backgroundColor": "#0D121F",
              "textColor": "#F8FAFC",
              "accentColor": "#F59E0B",
              "cardBgColor": "#151D30"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_family_buffet",
    "name": "Mẫu 03 · Đại Tiệc Gia Đình & Buffet Hải Sản",
    "description": "Giao diện ấm áp cho đại tiệc gia đình, sinh nhật & Buffet 85+ món.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#EA580C",
      "secondaryColor": "#1C1917",
      "fontFamily": "Inter",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#FFFFFF",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navclassic_1",
              "node_banneritalian_2",
              "node_abouteditorialcards_3",
              "node_menuitalian_4",
              "node_highlightstatscounter_5",
              "node_pricingbuffettiers_6",
              "node_videoembed_7",
              "node_trusttestimonials_8",
              "node_bookingsplitmap_9",
              "node_newsfeaturedsplit_10",
              "node_footernewsletter_11"
            ]
          },
          "node_navclassic_1": {
            "id": "node_navclassic_1",
            "type": "NavClassic",
            "parentId": "root",
            "props": {
              "logoUrl": "{{business.logo_url}}",
              "brandName": "{{business.name}}",
              "menuItems": [
                {
                  "label": "Giới thiệu",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn 85+ Món",
                  "href": "#menu"
                },
                {
                  "label": "Vé Buffet",
                  "href": "#pricing"
                },
                {
                  "label": "Không gian",
                  "href": "#gallery"
                },
                {
                  "label": "Khách hàng",
                  "href": "#reviews"
                },
                {
                  "label": "Ưu đãi đoàn",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn đoàn: {{business.phone}}",
              "ctaHref": "#booking",
              "backgroundColor": "#FFFFFF",
              "textColor": "#1C1917",
              "accentColor": "#EA580C",
              "sticky": true
            },
            "childrenIds": []
          },
          "node_banneritalian_2": {
            "id": "node_banneritalian_2",
            "type": "BannerItalian",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "ĐẠI TIỆC BUFFET 85+ MÓN • SUM VẦY BA THẾ HỆ",
              "titleLine1": "Bàn Tiệc Đầy Ắp,",
              "titleAccent": "Hải Sản & Nướng Tảng",
              "titleLine3": "Trọn Niềm Vui.",
              "subtitle": "Đại tiệc 85+ món Á – Âu, quầy hải sản châm mới liên tục & khu vui chơi trẻ em riêng.",
              "primaryCtaLabel": "Xem thực đơn 85+ món",
              "secondaryCtaLabel": "Đặt bàn gia đình",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85",
              "insetImage": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=600&q=80",
              "insetTitle": "Quầy Hải Sản & Bò Mỹ Nướng Tảng",
              "insetSub": "Châm nóng liên tục • Không giới hạn",
              "spineMetricTop": "85+ MÓN",
              "spineMetricLabel": "4.500+ Gia Đình",
              "stampText": "ĐẠI TIỆC GIA ĐÌNH • BUFFET HẢI SẢN •",
              "backgroundColor": "#FFF7ED",
              "textColor": "#1C1917",
              "accentColor": "#EA580C",
              "menuPreview": [
                {
                  "name": "Tagliolini al Tartufo Bianco",
                  "price": "€38",
                  "desc": "40-yolk hand-cut pasta, cultured Alpine butter, Alba white truffle"
                },
                {
                  "name": "Pizza Burrata & Prosciutto 24M",
                  "price": "€27",
                  "desc": "72-hour sourdough crust, San Marzano DOP, creamy Puglia burrata"
                },
                {
                  "name": "Tiramisù Classico della Nonna",
                  "price": "€16",
                  "desc": "Espresso-steeped savoiardi, organic mascarpone zabaglione, cacao"
                }
              ]
            },
            "childrenIds": []
          },
          "node_abouteditorialcards_3": {
            "id": "node_abouteditorialcards_3",
            "type": "AboutEditorialCards",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "ĐIỂM HẸN SUM VẦY BA THẾ HỆ",
              "heading": "Nơi Ông Bà, Cha Mẹ & Các Bé Đều Tìm Thấy Món Ngon Yêu Thích",
              "intro": "Tại {{business.name}}, bữa ăn cuối tuần của gia đình luôn trọn vẹn niềm vui: từ quầy súp bổ dưỡng thanh đạm cho người lớn tuổi, hải sản hấp nóng hổi đến quầy nướng, kem tươi và góc vui chơi an toàn cho bé.",
              "heroImage": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80",
              "values": [
                {
                  "title": "Quầy Hải Sản Châm Mới Liên Tục 15 Phút",
                  "desc": "Cua biển, ghẹ xanh, tôm càng, bề bề, ốc hương và hàu sữa nướng phô mai luôn nóng sốt trên quầy line suốt ca phục vụ."
                },
                {
                  "title": "Không Gian Sảnh Rộng & Khu Vui Chơi Trẻ Em",
                  "desc": "Bàn tròn gia đình ấm cúng, ghế em bé tiêu chuẩn cùng khu nhà bóng có nhân viên trông coi để bố mẹ thảnh thơi thưởng thức."
                },
                {
                  "title": "Trọn Gói Minh Bạch · Không Giới Hạn Thời Gian",
                  "desc": "Giá vé niêm yết rõ ràng, miễn phí cho bé dưới 1m và không giới hạn thời gian dùng bữa để cả nhà trò chuyện thoải mái."
                }
              ],
              "ctaLabel": "Xem danh sách món ngon",
              "ctaHref": "#menu",
              "accentColor": "#EA580C",
              "backgroundColor": "#FFF7ED",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_highlightstatscounter_5": {
            "id": "node_highlightstatscounter_5",
            "type": "HighlightStatsCounter",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "stats": [
                {
                  "num": "85+ Món",
                  "label": "Quầy Buffet Hải Sản & Nướng Á – Âu"
                },
                {
                  "num": "350 Chỗ",
                  "label": "Sảnh Tiệc Rộng & Phòng Gia Đình"
                },
                {
                  "num": "0đ Vé Bé",
                  "label": "Miễn Phí Trẻ Em Cao Dưới 1.0m"
                },
                {
                  "num": "4.9 ★",
                  "label": "Hơn 4.500+ Gia Đình Hài Lòng"
                }
              ],
              "backgroundColor": "#1E1612",
              "accentColor": "#FB923C",
              "textColor": "#FFF7ED"
            },
            "childrenIds": []
          },
          "node_pricingbuffettiers_6": {
            "id": "node_pricingbuffettiers_6",
            "type": "PricingBuffetTiers",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Bảng Giá Vé Buffet Gia Đình & Đoàn Tiệc Tại {{business.name}}",
              "note": "Trẻ em dưới 1m: Miễn phí · Cao 1m – 1m3: Giảm 50% · Đoàn từ 10 người lớn tặng ngay bánh kem sinh nhật hoặc giảm 10% khi gọi {{business.phone}}.",
              "plans": [
                {
                  "title": "Buffet Trưa Sum Họp (60+ Món Nướng & Hải Sản)",
                  "price": "359.000đ",
                  "unit": "/ người lớn (T2 – T6)",
                  "desc": "Đầy đủ quầy tôm sú, hàu nướng, mực ống, bò Mỹ nướng tảng, sushi, món nóng gia đình, lẩu tại bàn & 20 món tráng miệng.",
                  "vip": false
                },
                {
                  "title": "Buffet Đại Tiệc Hải Sản Thượng Hạng & Cua Ghẹ (85+ Món)",
                  "price": "529.000đ",
                  "unit": "/ người lớn (Tối & Cuối tuần)",
                  "desc": "Bao gồm toàn bộ quầy tiêu chuẩn + Không giới hạn Cua biển hấp, Ghẹ xanh, Tôm càng xanh, Sashimi cá hồi Na Uy & Súp bào ngư tại bàn.",
                  "vip": true
                }
              ],
              "accentColor": "#EA580C",
              "backgroundColor": "#FFF7ED",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_videoembed_7": {
            "id": "node_videoembed_7",
            "type": "VideoEmbed",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Toàn Cảnh Quầy Hải Sản Nóng Sốt & Không Gian {{business.name}}",
              "videoUrl": "https://www.youtube.com/embed/xPPLbEFbCAo",
              "borderRadius": 20,
              "aspectRatio": "16/9",
              "backgroundColor": "#FFFFFF",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_trusttestimonials_8": {
            "id": "node_trusttestimonials_8",
            "type": "TrustTestimonials",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "heading": "Hàng Ngàn Gia Đình Chọn {{business.name}} Cho Dịp Cuối Tuần & Sinh Nhật",
              "reviews": [
                {
                  "name": "Gia đình Anh Quốc Bảo — Quận 3",
                  "text": "Đại gia đình 14 người tổ chức thượng thọ cho bố mẹ ở đây ai cũng ưng ý. Cua ghẹ chắc thịt châm liên tục không phải chờ, ông bà khen súp bào ngư rất vừa miệng."
                },
                {
                  "name": "Chị Phương Thảo — Mẹ 2 bé nhỏ",
                  "text": "Điểm cộng tuyệt đối là có khu vui chơi trẻ em sạch sẽ ngay cạnh khu bàn gia đình. Hai bé ăn xong vào chơi ngoan nên vợ chồng mình ăn hải sản rất thảnh thơi."
                },
                {
                  "name": "Anh Minh Đức — Trưởng phòng Nhân sự",
                  "text": "Đặt tiệc liên hoan phòng 25 người tại {{business.name}} được giảm 10%, hỗ trợ xuất hóa đơn VAT nhanh gọn và tặng backdrop chúc mừng rất chu đáo."
                }
              ],
              "accentColor": "#EA580C",
              "backgroundColor": "#FFF7ED",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_bookingsplitmap_9": {
            "id": "node_bookingsplitmap_9",
            "type": "BookingSplitMap",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Đặt Bàn Gia Đình & Chỉ Đường Tới {{business.name}}",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "weekdayHours": "Thứ 2 – Thứ 6: Ca Trưa 11:00 – 14:30 · Ca Tối 17:30 – 22:00",
              "weekendHours": "Thứ 7 – Chủ Nhật & Ngày Lễ: 10:30 – 22:30 (Đón khách xuyên suốt)",
              "mapEmbedUrl": "https://maps.google.com/maps?q=128%20Nguy%E1%BB%85n%20Hu%E1%BB%87%2C%20Qu%E1%BA%ADn%201%2C%20TP.HCM&t=&z=16&ie=UTF8&iwloc=&output=embed",
              "accentColor": "#EA580C",
              "backgroundColor": "#FFFFFF",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_newsfeaturedsplit_10": {
            "id": "node_newsfeaturedsplit_10",
            "type": "NewsFeaturedSplit",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "KHUYẾN MÃI GIA ĐÌNH & ĐOÀN TIỆC",
              "heading": "Ưu Đãi Sinh Nhật & Mùa Lễ Hội Tại {{business.name}}",
              "subheading": "Đặt bàn trước để nhận ngay ưu đãi đi theo nhóm gia đình, miễn phí trang trí tiệc sinh nhật cho bé và quà tặng hấp dẫn.",
              "featuredBadge": "Ưu Đãi Hot Nhất Tuần Này",
              "featuredDate": "Áp dụng Cả Tuần · Đặt trước 4 giờ",
              "featuredVenue": "Sảnh Gia Đình & Phòng Tiệc Riêng",
              "featuredQuota": "Tặng gói trang trí trị giá 600.000đ",
              "featuredTitle": "Đi 4 Tặng 1 Vé Buffet Trưa & Miễn Phí Bánh Kem Sinh Nhật Trong Tháng",
              "featuredExcerpt": "Dành riêng cho gia đình và nhóm bạn đặt bàn trực tuyến hoặc qua hotline {{business.phone}}: Tặng ngay 01 vé Buffet cho mỗi nhóm 4 người lớn khung trưa T2–T6, kèm bánh kem tươi cho khách có sinh nhật trong tháng.",
              "featuredHighlights": "Miễn phí trang trí bóng bay & bảng tên chúc mừng sinh nhật | Tặng 01 tháp nước ép trái cây nhiệt đới cho bàn từ 6 khách | Giữ khu vực bàn gần góc vui chơi trẻ em",
              "featuredImage": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
              "ctaLabel": "Giữ Bàn Nhận Ưu Đãi",
              "ctaHref": "#booking",
              "sidePosts": [
                {
                  "tag": "Thực Đơn Mới",
                  "date": "18 Tháng 12 · Phục vụ cả tuần",
                  "title": "Ra Mắt Bộ Sưu Tập Món Nướng Thảo Mộc Mùa Lễ Hội",
                  "desc": "Thưởng thức hương vị ấm áp từ sườn cừu Úc nướng hương thảo, tôm hùm đút lò và sốt vang đỏ nấu chậm 24 giờ.",
                  "thumb": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80"
                },
                {
                  "tag": "Ưu Đãi Đặt Trước",
                  "date": "22 Tháng 12 · Thứ 2 – Thứ 5",
                  "title": "Tặng Rượu Vang Khai Vị Cho Bàn Đặt Trước Từ 4 Khách",
                  "desc": "Áp dụng cho khung giờ bữa tối từ Thứ Hai đến Thứ Năm hàng tuần khi đặt bàn trực tuyến hoặc gọi {{business.phone}}.",
                  "thumb": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80"
                },
                {
                  "tag": "Góc Bếp Trưởng",
                  "date": "28 Tháng 12 · Tủ ủ Dry-Aged",
                  "title": "Nghệ Thuật Ủ Khô 28 Ngày Tạo Nên Miếng Steak Mềm Mọng",
                  "desc": "Khám phá quy trình kiểm soát nhiệt độ 2°C và đá muối Himalaya tại tủ ủ thịt trưng bày ngay sảnh chính.",
                  "thumb": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=400&q=80"
                }
              ],
              "accentColor": "#EA580C",
              "backgroundColor": "#FFF7ED",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footernewsletter_11": {
            "id": "node_footernewsletter_11",
            "type": "FooterNewsletter",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "tagline": "Đại tiệc Buffet Hải sản & Nướng ấm cúng — Nơi gắn kết yêu thương cho mọi gia đình Việt.",
              "newsletterTitle": "Nhận Voucher Đi 4 Tính 3 & Lịch Món Mới Hàng Tháng",
              "newsletterDesc": "Để lại email để nhận ngay mã giảm 15% cho bữa tiệc gia đình đầu tiên tại {{business.name}}.",
              "buttonLabel": "Nhận Voucher",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "facebookUrl": "https://facebook.com",
              "instagramUrl": "https://instagram.com",
              "copyright": "© 2026 {{business.name}} Family Seafood Buffet. Bảo lưu mọi quyền.",
              "accentColor": "#FB923C",
              "backgroundColor": "#1E1612",
              "textColor": "#F5F5F4"
            },
            "childrenIds": []
          },
          "node_menuitalian_4": {
            "id": "node_menuitalian_4",
            "type": "MenuItalian",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỰC ĐƠN ĐẠI TIỆC 85+ MÓN · SUM VẦY BA THẾ HỆ",
              "heading": "Thực Đơn Tiêu Biểu Quầy Line & Gọi Món Gia Đình — {{business.name}}",
              "subheading": "Chuyển nhanh giữa các nhóm món yêu thích — châm nóng liên tục từ quầy hải sản, quầy nướng tảng đến tráng miệng.",
              "allTabLabel": "Tất cả quầy",
              "dishes": [
                {
                  "name": "Tôm Càng Xanh & Ghẹ Tươi Đút Lò Phô Mai Bơ Tỏi",
                  "category": "Hải sản",
                  "price": "Không giới hạn",
                  "badge": "Quầy Hải Sản Nóng",
                  "desc": "Tôm càng size lớn chẻ đôi nướng phô mai béo ngậy cùng ghẹ xanh hấp sả châm mới mỗi 10 phút.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Dẻ Sườn Bò Mỹ & Thăn Bò Úc Nướng Tảng Carving",
                  "category": "Nướng tảng",
                  "price": "Phục vụ tại quầy",
                  "badge": "Best Seller",
                  "desc": "Thái lát nóng trực tiếp tại quầy Carving Station dùng kèm sốt tiêu đen và rau củ đút lò.",
                  "image": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Mỳ Ý Tươi Cán Tay Hải Sản Sốt Cà Chua Nướng",
                  "category": "Pasta & Pizza",
                  "price": "Không giới hạn",
                  "badge": "Các bé mê thích",
                  "desc": "Sợi Pasta tươi xào tôm sú, vẹm xanh và sốt cà chua Ý chín mọng thơm dịu dễ ăn.",
                  "image": "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Pizza Phô Mai Mozzarella Sữa Tươi Nướng Lò Củi",
                  "category": "Pasta & Pizza",
                  "price": "Ra lò liên tục",
                  "badge": "Nóng giòn",
                  "desc": "Đế bánh mềm xốp viền giòn phủ đẫm phô mai kéo sợi và lá húng quế tươi thơm.",
                  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Súp Bào Ngư Hạt Sen & Lẩu Hải Sản Thanh Ngọt",
                  "category": "Hải sản",
                  "price": "Phục vụ tại bàn",
                  "badge": "Bổ dưỡng ông bà",
                  "desc": "Nước dùng hầm xương và nấm tươi ngọt lành, ấm bụng cho cả đại gia đình sum họp.",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Quầy Tráng Miệng Bánh Tiramisu, Kem Ý & Chè Mát",
                  "category": "Tráng miệng",
                  "price": "20+ Món ngọt",
                  "badge": "Ngọt ngào",
                  "desc": "Tiramisu kem phô mai mịn, bánh Lava chocolate tan chảy và trái cây nhiệt đới theo mùa.",
                  "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn gia đình ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#FFFAF3",
              "textColor": "#1C1917",
              "accentColor": "#EA580C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_indochine_omakase",
    "name": "Mẫu 04 · Đông Dương Heritage & Mỹ Vị Việt",
    "description": "Kiến trúc Đông Dương hoài cổ, tôn vinh thực đơn mỹ vị Việt tinh tế.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#D97706",
      "secondaryColor": "#14110F",
      "fontFamily": "Georgia",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#14110F",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_naveditorialsplit_1",
              "node_bannerasianfusion_2",
              "node_abouttimelineheritage_3",
              "node_menuasianfusion_4",
              "node_highlightbentogrid_5",
              "node_pricingomakasetasting_6",
              "node_mediastoryreel_7",
              "node_trustsplitfaqguarantee_8",
              "node_bookingconciergesplit_9",
              "node_newsmagazineeditorial_10",
              "node_footerluxurycentered_11"
            ]
          },
          "node_naveditorialsplit_1": {
            "id": "node_naveditorialsplit_1",
            "type": "NavEditorialSplit",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "brandTagline": "INDOCHINE HERITAGE & VIETNAMESE CUISINE",
              "serviceShiftText": "Trưa Di Sản 11:00–14:30 · Tối Mỹ Vị 17:30–22:30",
              "phone": "{{business.phone}}",
              "menuItems": [
                {
                  "label": "Biên niên sử",
                  "href": "#about"
                },
                {
                  "label": "Tác phẩm Việt",
                  "href": "#menu"
                },
                {
                  "label": "Kỹ nghệ bếp",
                  "href": "#highlights"
                },
                {
                  "label": "Thực đơn 5 Chương",
                  "href": "#pricing"
                },
                {
                  "label": "Hậu trường",
                  "href": "#gallery"
                },
                {
                  "label": "Báo chí",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn Đông Dương",
              "ctaHref": "#booking",
              "backgroundColor": "#14110F",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_bannerasianfusion_2": {
            "id": "node_bannerasianfusion_2",
            "type": "BannerAsianFusion",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "verticalNote": "INDOCHINE HERITAGE • HÀ NỘI • HUẾ • SÀI GÒN",
              "eyebrow": "DI SẢN ĐÔNG DƯƠNG • MỸ VỊ VIỆT ĐƯƠNG ĐẠI",
              "titleLine1": "Hồn Cốt Di Sản,",
              "titleAccent": "Dệt Trên Lụa Mềm",
              "titleLine3": "& Khói Bếp Việt.",
              "subtitle": "Mỹ vị Việt đương đại chế tác tinh xảo giữa không gian biệt thự Đông Dương hoài cổ.",
              "primaryCtaLabel": "Đặt bàn Đông Dương",
              "secondaryCtaLabel": "Xem thực đơn 5 chương",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85",
              "chefLabel": "TUYỆT PHẨM BẾP TRƯỞNG",
              "chefDishName": "Thăn Bò Nướng Thảo Mộc Tây Bắc & Sốt Tiêu Phú Quốc",
              "chefDishMeta": "Thực đơn 5 Chương Di Sản • Hòa tấu Đàn Tranh mỗi tối",
              "footerLeft": "Biệt Thự Đông Dương • Phòng VIP Ngoại Giao",
              "footerRight": "Trưa 11:00 – 14:30 • Tối 17:30 – 22:30",
              "backgroundColor": "#14110F",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706",
              "menuPreview": [
                {
                  "name": "Charcoal-Grilled Mekong River Prawn & Green Rice",
                  "price": "$38",
                  "desc": "Hanoi young cốm crust, fermented Phu Quoc peppercorn emulsion, pomelo blossom oil"
                },
                {
                  "name": "48-Hour Smoked Wagyu Short Rib Phở Jus",
                  "price": "$46",
                  "desc": "Star anise & charred ginger bone reduction, heirloom herbs, crispy rice paper mille-feuille"
                },
                {
                  "name": "Lotus Seed, Pandan & Coconut Cloud Tart",
                  "price": "$18",
                  "desc": "Hue royal lake lotus, roasted black sesame praline, warm palm nectar glaze"
                }
              ]
            },
            "childrenIds": []
          },
          "node_abouttimelineheritage_3": {
            "id": "node_abouttimelineheritage_3",
            "type": "AboutTimelineHeritage",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "BIÊN NIÊN SỬ ĐÔNG DƯƠNG",
              "heading": "Hành trình gìn giữ hồn cốt ẩm thực Việt tại {{business.name}}",
              "intro": "Chạm vào từng mốc năm để theo dõi chặng đường sưu tầm công thức cổ truyền ba miền và kiến tạo không gian văn hóa ẩm thực Đông Dương.",
              "milestones": [
                {
                  "year": "2012",
                  "title": "Khởi nguồn từ căn bếp ven biển 8 bàn gỗ",
                  "highlight": "08 Bàn đầu tiên · 100% Hải sản lưới ngày",
                  "desc": "Bắt đầu từ niềm trăn trở giữ trọn vị ngọt nguyên bản của hải sản vừa cập bến và các loại thảo mộc bản địa tươi mới mỗi sớm mai.",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "year": "2017",
                  "title": "Mở rộng Sảnh Kiến Trúc Đông Dương & Hầm Vang",
                  "highlight": "150+ Nhãn vang Thế giới · 04 Phòng VIP",
                  "desc": "Ra mắt không gian giao thoa giữa gỗ tự nhiên ấm áp, gạch bông thủ công và hầm bảo quản rượu vang tiêu chuẩn nhiệt độ 14°C.",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "year": "2021",
                  "title": "Hệ thống Bể Oxy Tuần Hoàn & Nông Trại Liên Kết",
                  "highlight": "24 Bể hải sản sống · Rau hữu cơ Đà Lạt",
                  "desc": "Chủ động chuỗi cung ứng khép kín từ tàu đánh bắt trong ngày và nông trại rau củ theo mùa, minh bạch nguồn gốc từng nguyên liệu.",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "year": "2025",
                  "title": "Điểm hẹn Ẩm Thực Đương Đại được yêu thích",
                  "highlight": "120.000+ Lượt khách/năm · 4.9/5 Điểm hài lòng",
                  "desc": "Trở thành không gian quen thuộc cho những buổi sum họp gia đình, tiệc chiêu đãi đối tác và trải nghiệm ẩm thực tinh tuyển.",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
                }
              ],
              "backgroundColor": "#FBF6EC",
              "textColor": "#29201B",
              "accentColor": "#B45309",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_highlightbentogrid_5": {
            "id": "node_highlightbentogrid_5",
            "type": "HighlightBentoGrid",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "NGŨ VỊ & BỐN GIÁC QUAN",
              "heading": "4 giá trị văn hóa tạo nên bản sắc độc bản của {{business.name}}",
              "subtitle": "Từ chiếc bát gốm men rạn thủ công, làn khói trầm dịu nhẹ đến gia vị vùng cao thu hái theo mùa.",
              "tiles": [
                {
                  "badge": "NGHỆ THUẬT LỬA · 750°C",
                  "metric": "Than trắng Binchotan Nhật Bản",
                  "title": "Khóa trọn độ mọng ngọt bên trong lớp vỏ nướng thơm giòn",
                  "desc": "Không khói độc, tỏa bức xạ hồng ngoại giúp thớ thịt bò và hải sản chín đều từ tâm mà vẫn mọng nước.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "badge": "NGUỒN TƯƠI · 05:30 SÁNG",
                  "metric": "24 Bể oxy tuần hoàn nước biển",
                  "title": "Hải sản bơi sống tuyển chọn trực tiếp từ ghe lưới ngày",
                  "desc": "Kiểm soát độ mặn và nhiệt độ nước biển chuẩn tự nhiên cho từng loài.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "NƯỚC SỐT · 36 GIỜ",
                  "metric": "100% Thảo mộc & xương hầm tự nhiên",
                  "title": "Nói không với bột ngọt công nghiệp và phụ gia tạo màu",
                  "desc": "Vị ngọt hậu thanh tao chiết xuất từ xương ống, rau củ nướng và rượu vang.",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "HẦM VANG · 14°C CHUẨN",
                  "metric": "120+ Nhãn vang Cựu & Tân Thế Giới",
                  "title": "Sommelier tư vấn kết hợp hương vị nâng tầm từng món ăn",
                  "desc": "Từ Sauvignon Blanc thanh mát cho hải sản đến Bordeaux cổ điển cho món nướng.",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
                }
              ],
              "backgroundColor": "#1F1915",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_pricingomakasetasting_6": {
            "id": "node_pricingomakasetasting_6",
            "type": "PricingOmakaseTasting",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "eyebrow": "THỰC ĐƠN MỸ VỊ ĐÔNG DƯƠNG THEO CHƯƠNG",
              "heading": "Hành trình 5 Chương Ẩm Thực Di Sản Việt tại {{business.name}}",
              "subtitle": "Lựa chọn thực đơn Trưa Nhã Nhặn tiếp khách hoặc thực đơn Tối Hoàng Cung trọn vẹn 5 chương cùng trà đạo & rượu vang.",
              "lunchLabel": "Set Trưa Nhã Nhặn (4 Chương)",
              "lunchPrice": "690.000đ",
              "lunchTime": "11:00 – 14:00 (Thứ 2 – Chủ Nhật)",
              "dinnerLabel": "Set Tối Đông Dương Hoàng Cung (5 Chương)",
              "dinnerPrice": "1.390.000đ",
              "dinnerTime": "17:30 – 22:00 (Bao gồm Tôm Hùm & Đàn Tranh Live)",
              "winePairingLabel": "Ghép 03 ly Rượu Vang Pháp hoặc Rượu Thủ Công Bản Địa (+350.000đ / khách)",
              "courses": [
                {
                  "step": "Chương 01 · Amuse-Bouche",
                  "dishName": "Hàu Pháp Fine de Claire & Trứng Cá Hồi Ikura",
                  "desc": "Dùng lạnh cùng đá bào giấm Yuzu và lá tía tô non đánh thức vị giác.",
                  "tierTag": "Phục vụ cả Trưa & Tối"
                },
                {
                  "step": "Chương 02 · Súp Nóng",
                  "dishName": "Súp Bào Ngư Nấm Matsutake Hầm Chậm",
                  "desc": "Nước dùng trong vắt hầm 24 giờ cùng táo đỏ và sò điệp khô Hokkaido.",
                  "tierTag": "Phục vụ cả Trưa & Tối"
                },
                {
                  "step": "Chương 03 · Hải Sản Biển Sâu",
                  "dishName": "Tôm Hùm Bông Nướng Bơ Thảo Mộc & Măng Tây Trắng",
                  "desc": "Tôm hùm sống nướng than Binchotan, rưới sốt Bisque cô đặc.",
                  "tierTag": "Đặc quyền Set Tối Thượng Hạng"
                },
                {
                  "step": "Chương 04 · Món Chính Lửa Than",
                  "dishName": "Thăn Nội Bò Wagyu MB7 hoặc Cá Tuyết Đen Sốt Miso",
                  "desc": "Thực khách tùy chọn món chính theo khẩu vị cùng khoai tây nghiền Truffle.",
                  "tierTag": "Phục vụ cả Trưa & Tối"
                },
                {
                  "step": "Chương 05 · Tráng Miệng & Trà",
                  "dishName": "Bánh Mousse Chanh Dây Vàng 24K & Trà Ô Long Nướng",
                  "desc": "Khép lại bữa tiệc bằng vị chua thanh nhẹ và hương trà ấm dịu.",
                  "tierTag": "Phục vụ cả Trưa & Tối"
                }
              ],
              "ctaLabel": "Giữ bàn Tasting Đông Dương",
              "ctaHref": "#booking",
              "backgroundColor": "#14110F",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_mediastoryreel_7": {
            "id": "node_mediastoryreel_7",
            "type": "MediaStoryReel",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "eyebrow": "NHẬT KÝ GIAN BẾP DI SẢN 24H",
              "heading": "Một ngày chuẩn bị yến tiệc bên trong biệt thự {{business.name}}",
              "subtitle": "Theo dõi 4 khoảnh khắc từ phiên chợ sớm tuyển chọn rau thơm bản địa đến giờ lên đèn lồng và tiếng đàn tranh ngân vang.",
              "chapters": [
                {
                  "episode": "Tập 01 · 05:30 AM",
                  "duration": "01:45",
                  "title": "Đón chuyến ghe hải sản đầu ngày cập bến",
                  "story": "Bếp trưởng trực tiếp tuyển chọn những mẻ tôm hùm, cá mú đỏ và cua biển khỏe nhất vừa cập cảng để đưa thẳng về hệ thống bể oxy tại nhà hàng.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Tập 02 · 10:00 AM",
                  "duration": "02:10",
                  "title": "Nhóm lửa than trắng Binchotan 750°C trong gian bếp mở",
                  "story": "Quá trình ủ lửa than trắng kéo dài 45 phút để đạt nhiệt hồng ngoại ổn định, sẵn sàng khóa trọn vị ngọt mọng cho từng thớ thịt và hải sản.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Tập 03 · 05:30 PM",
                  "duration": "01:30",
                  "title": "Thức giấc hầm rượu vang & nghi thức chuẩn bị bàn tiệc tối",
                  "story": "Từng chiếc ly pha lê được đánh bóng thủ công, ánh nến thắp sáng và rượu vang được thở ở nhiệt độ lý tưởng trước giờ đón khách.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Tập 04 · 08:00 PM",
                  "duration": "02:05",
                  "title": "Khoảnh khắc trình diễn đốt rượu Flambé ngay tại bàn",
                  "story": "Trải nghiệm thị giác sống động và hương thơm quyến rũ lan tỏa khắp không gian trong những buổi tiệc kỷ niệm đáng nhớ.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1300&q=80"
                }
              ],
              "backgroundColor": "#1F1915",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_trustsplitfaqguarantee_8": {
            "id": "node_trustsplitfaqguarantee_8",
            "type": "TrustSplitFaqGuarantee",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "HIẾN CHƯƠNG NGUYÊN LIỆU BẢN ĐỊA & TIẾP ĐÓN",
              "heading": "Cam kết chuẩn mực phục vụ & đón tiếp tại {{business.name}}",
              "certCode": "CHỨNG NHẬN BẾP DI SẢN SẠCH & TRUY XUẤT VÙNG MIỀN",
              "certTitle": "100% Gia vị & đặc sản vùng miền tuyển chọn chính gốc từ nghệ nhân địa phương",
              "certDesc": "Mỗi đoàn khách quốc tế hay buổi sum họp gia đình đều được chuẩn bị thực đơn song ngữ Việt – Anh – Pháp và điều chỉnh tinh tế theo kiêng kỵ ẩm thực riêng.",
              "managerHotlineLabel": "Đường dây Lễ tân & Đặt tiệc Ngoại giao",
              "managerHotline": "{{business.phone}}",
              "partnersRibbon": "Nước mắm nhĩ Phú Quốc | Gạo ST25 Sóc Trăng | Rau hữu cơ Đà Lạt | Gốm sứ thủ công Bát Tràng | Hầm vang Pháp 14°C",
              "pledges": [
                {
                  "code": "CHUẨN MỰC 01",
                  "title": "Nguyên liệu tươi sống theo mùa ba miền",
                  "desc": "Không sử dụng thực phẩm đông lạnh lưu kho dài ngày hay bột ngọt công nghiệp trong toàn bộ nước dùng."
                },
                {
                  "code": "CHUẨN MỰC 02",
                  "title": "Thực đơn song ngữ & thuyết minh văn hóa món ăn",
                  "desc": "Đội ngũ phục vụ thông thạo tiếng Anh giới thiệu câu chuyện nguồn gốc từng món cho đối tác nước ngoài."
                },
                {
                  "code": "CHUẨN MỰC 03",
                  "title": "Phòng VIP Đông Dương riêng tư không phụ phí",
                  "desc": "Miễn phí sử dụng phòng riêng khép kín và xuất hóa đơn VAT điện tử ngay trong ngày cho doanh nghiệp."
                },
                {
                  "code": "CHUẨN MỰC 04",
                  "title": "Biểu diễn nhạc cụ dân tộc trực tiếp mỗi tối",
                  "desc": "Hòa tấu Đàn Tranh & Sáo Trúc dịu nhẹ từ 19:15 – 21:15 không thu phụ phí âm nhạc."
                }
              ],
              "backgroundColor": "#FBF6EC",
              "textColor": "#29201B",
              "accentColor": "#B45309",
              "featuredCardBgColor": "#1C1613"
            },
            "childrenIds": []
          },
          "node_bookingconciergesplit_9": {
            "id": "node_bookingconciergesplit_9",
            "type": "BookingConciergeSplit",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "eyebrow": "ĐẶT BÀN & CHỌN KHÔNG GIAN ĐÔNG DƯƠNG",
              "heading": "Giữ khung giờ đẹp & phòng khách ưng ý tại {{business.name}}",
              "subtitle": "Chọn số khách, khung giờ và khu vực ngồi (Sảnh Gạch Bông, Hiên Sân Vườn Đèn Lồng, Phòng VIP Huế – Hà Nội – Sài Gòn).",
              "seatingZones": "Sảnh Chính Đông Dương | Hiên Vườn Đèn Lồng | Phòng VIP Ngoại Giao | Quầy Bếp Nghệ Nhân",
              "conciergePerk": "Tặng trà sen Tây Hồ & mứt gừng chào mừng · Hỗ trợ in thực đơn song ngữ riêng cho đoàn tiếp đối tác",
              "hotline": "{{business.phone}}",
              "submitLabel": "Xác nhận giữ bàn Đông Dương",
              "backgroundColor": "#14110F",
              "textColor": "#FAF5EE",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_newsmagazineeditorial_10": {
            "id": "node_newsmagazineeditorial_10",
            "type": "NewsMagazineEditorial",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "BÁO CHÍ QUỐC TẾ & TRONG NƯỚC VINH DANH",
              "heading": "Góc nhìn phê bình ẩm thực về hành trình di sản tại {{business.name}}",
              "subtitle": "Chạm vào từng ấn phẩm Michelin Guide, Tatler Dining và Vietcetera để đọc các bài viết chuyên sâu về căn bếp của chúng tôi.",
              "mentions": [
                {
                  "outlet": "MICHELIN GUIDE",
                  "issueDate": "Ấn phẩm Mùa Thu – Đông · 2026",
                  "verdictBadge": "Michelin Selected · Hải sản & Lửa than",
                  "headline": "Nghệ thuật nâng tầm hải sản bản địa trên bếp lửa than Binchotan 750°C",
                  "pullQuote": "“Sự tinh khiết của hải sản lưới ngày kết hợp cùng kỹ thuật nướng than Binchotan chuẩn xác khiến mỗi món ăn tại đây đều mang dấu ấn khó quên.”",
                  "criticNote": "Hội đồng thẩm định đặc biệt ấn tượng với món Tôm hùm bông nướng bơ nhím biển, quy trình duyệt nguyên liệu sống tại bàn và danh mục 120 nhãn vang trắng phối hợp hài hòa.",
                  "dishHighlight": "Tôm hùm bông sốt Uni & Cá tuyết đen nướng Miso",
                  "eventSchedule": "Phục vụ thực đơn Tasting & Hải sản sống mỗi tối 17:30 – 22:30",
                  "guestPrivilege": "Tặng Amuse-Bouche của Bếp trưởng khi đặt bàn trước qua Website",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "outlet": "TATLER DINING",
                  "issueDate": "Top 20 Best Tables · 2026",
                  "verdictBadge": "Không gian Tiếp khách & Sự kiện Sang trọng nhất",
                  "headline": "Ốc đảo kiến trúc ấm cúng cho những buổi tiệc kỷ niệm & ký kết thượng lưu",
                  "pullQuote": "“Một không gian giao thoa tinh tế giữa gỗ ấm, ánh nến và hầm rượu vang 14°C — nơi những phòng tiệc VIP khép kín chiều lòng những vị khách khắt khe nhất.”",
                  "criticNote": "Phong cách phục vụ chuẩn Fine Dining đúng nhịp độ, kết hợp âm nhạc Jazz Acoustic trực tiếp tối Thứ Sáu và Thứ Bảy giúp thực khách tận hưởng trọn vẹn câu chuyện bên bàn tiệc.",
                  "dishHighlight": "Thăn nội Wagyu MB7 đốt rượu Cognac tại bàn",
                  "eventSchedule": "Live Jazz & Violin: 19:30 – 22:00 Thứ Sáu & Thứ Bảy hàng tuần",
                  "guestPrivilege": "Miễn phí trang trí hoa tươi & thiệp in tên riêng cho tiệc kỷ niệm",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "outlet": "VIETCETERA FLAVORS",
                  "issueDate": "Chuyên đề Bếp Mở Đương Đại · 2026",
                  "verdictBadge": "Điểm hẹn Ẩm thực Bản địa Đổi mới",
                  "headline": "Từ chuyến ghe cá lúc 05:30 sáng đến bàn tiệc Chef’s Counter rực lửa",
                  "pullQuote": "“Không cần những kỹ xảo phô trương, căn bếp chinh phục người trẻ sành vị bằng sự minh bạch nguồn gốc nguyên liệu từ ghe biển đến bàn ăn.”",
                  "criticNote": "Quầy Chef’s Counter 14 ghế ngồi trực diện gian bếp mở là vị trí đáng đặt trước nhất để chiêm ngưỡng màn trình diễn chế biến nóng và trò chuyện cùng Bếp trưởng.",
                  "dishHighlight": "Quầy Chef’s Counter 5 chương & Cocktail thảo mộc bản địa",
                  "eventSchedule": "Chef’s Table Đặc Biệt: Giới hạn 14 ghế mỗi tối",
                  "guestPrivilege": "Ưu tiên chọn ghế trực diện bếp mở khi giữ chỗ trước 24 giờ",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "outlet": "VNEXPRESS ẨM THỰC",
                  "issueDate": "Cẩm nang Tiệc Gia Đình & Lễ Hội · 2026",
                  "verdictBadge": "Top Nhà hàng Hải sản & Gia đình Uy tín",
                  "headline": "Chuẩn mực cân điện tử minh bạch tại bàn và thực đơn chiều lòng ba thế hệ",
                  "pullQuote": "“Quy trình cân điện tử trừ rổ tại bàn và cam kết bảo chứng độ tươi 100% mang lại sự an tâm tuyệt đối cho các bữa tiệc đại gia đình.”",
                  "criticNote": "Thực đơn được thiết kế cân bằng từ các món súp bào ngư, cá mú hấp thanh vị cho người lớn tuổi đến tôm hùm đút lò phô mai hấp dẫn trẻ nhỏ.",
                  "dishHighlight": "Combo Đại Tiệc Hải Sản Gia Đình & Lẩu cá mú nấu ngót",
                  "eventSchedule": "Ưu đãi Gia đình Cuối tuần: Trưa & Tối Thứ Bảy – Chủ Nhật",
                  "guestPrivilege": "Tặng 01 tháp nước ép trái cây tươi cho bàn gia đình từ 6 khách",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1100&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn trải nghiệm ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#FBF6EC",
              "textColor": "#29201B",
              "accentColor": "#B45309",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footerluxurycentered_11": {
            "id": "node_footerluxurycentered_11",
            "type": "FooterLuxuryCentered",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "ctaEyebrow": "KHÔNG GIAN VĂN HÓA & MỸ VỊ VIỆT",
              "ctaHeading": "Trân Trọng Đón Tiếp Quý Khách Tại Biệt Thự {{business.name}}",
              "ctaButtonLabel": "Đặt Bàn Tiếp Khách Ngay",
              "ctaButtonHref": "#booking",
              "brandName": "{{business.name}}",
              "brandTagline": "INDOCHINE ARCHITECTURE · VIETNAMESE TASTING · PRIVATE ROOMS",
              "address": "{{business.address}}",
              "openHours": "Trưa: 11:00 – 14:30 | Tối: 17:30 – 22:30 (Biểu diễn Đàn Tranh 19:15)",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "copyright": "© 2026 {{business.name}} Indochine Heritage. Bảo lưu mọi quyền.",
              "backgroundColor": "#0E0B0A",
              "textColor": "#EFE8DF",
              "accentColor": "#D97706"
            },
            "childrenIds": []
          },
          "node_menuasianfusion_4": {
            "id": "node_menuasianfusion_4",
            "type": "MenuAsianFusion",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "MỸ VỊ ĐÔNG DƯƠNG · SILK & BAMBOO SHOWCASE",
              "heading": "Tuyệt Phẩm Bếp Trưởng & Bảng Thực Đơn Mỹ Vị Việt Tại {{business.name}}",
              "subheading": "Mỗi món ăn là một câu chuyện về vùng nguyên liệu bản địa, nghệ thuật gia vị truyền thống và phong thái trình bày đương đại.",
              "signatures": [
                {
                  "name": "Chả Cá Lăng Sông Đà Nướng Nghệ & Thì Là Non",
                  "badge": "Di sản Bắc Bộ",
                  "price": "480.000đ",
                  "desc": "Cá lăng ướp riềng nghệ tươi và mẻ chua 12 giờ, nướng than hồng phục vụ nóng trên chảo đồng.",
                  "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Tôm Hùm Bông Nha Trang Hấp Nước Dừa Xiêm",
                  "badge": "Tinh hoa Biển Việt",
                  "price": "1.290.000đ",
                  "desc": "Vị ngọt thanh của dừa xiêm Bến Tre thấm sâu vào từng thớ thịt tôm hùm săn chắc.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Cơm Chiên Cua Cà Mau Nấu Nồi Đất & Trứng Cá Chuồn",
                  "badge": "Mỹ vị Phương Nam",
                  "price": "420.000đ",
                  "desc": "Hạt cơm gạo ST25 săn giòn cháy cạnh dưới đáy thố đất nung, quyện đầy thịt càng cua tươi.",
                  "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80"
                }
              ],
              "menuList": [
                {
                  "group": "Khai Vị & Cuốn Di Sản",
                  "name": "Gỏi Bưởi Hồng Tôm Sú Biển & Dừa Nướng Giòn",
                  "price": "225.000đ",
                  "desc": "Tép bưởi Da Xanh mọng nước trộn tôm sú hấp dừa, rau răm và nước mắm kẹo tắc."
                },
                {
                  "group": "Khai Vị & Cuốn Di Sản",
                  "name": "Há Cảo Tôm Hùm & Sò Điệp Xông Khói Trà Ô Long",
                  "price": "285.000đ",
                  "desc": "Gói thủ công 18 nếp gấp tinh xảo, xông hương lá trà Ô Long Bảo Lộc trong xửng tre."
                },
                {
                  "group": "Khai Vị & Cuốn Di Sản",
                  "name": "Súp Bào Ngư Nấm Đông Cô Hầm Gà Ác Thảo Mộc",
                  "price": "360.000đ",
                  "desc": "Nước dùng trong vắt ninh 12 giờ cùng kỷ tử, táo đỏ và bào ngư tươi giòn ngọt."
                },
                {
                  "group": "Món Chính & Lửa Bếp Việt",
                  "name": "Thăn Nội Bò Nướng Than Sốt Tiêu Đen Phú Quốc & Hồi Quế",
                  "price": "860.000đ",
                  "desc": "Giao thoa giữa miếng bò hồng mọng kiểu Pháp và tầng hương quế hồi, thảo quả Việt Nam."
                },
                {
                  "group": "Món Chính & Lửa Bếp Việt",
                  "name": "Vịt Quay Da Giòn Ướp Ngũ Vị & Bánh Bao Lá Dứa",
                  "price": "490.000đ",
                  "desc": "Vịt ủ gió 24 giờ quay lò gạch da giòn tan, chấm tương mận chín nhà làm."
                },
                {
                  "group": "Món Chính & Lửa Bếp Việt",
                  "name": "Chè Sen Nhãn Lồng Hưng Yên & Thạch Hoa Nhài Lạnh",
                  "price": "135.000đ",
                  "desc": "Hạt sen bở tơi lồng trong cùi nhãn dày giòn ngọt, ướp hương hoa nhài tươi đầu mùa."
                }
              ],
              "ctaLabel": "Đặt bàn thưởng thức mỹ vị Việt",
              "ctaHref": "#booking",
              "backgroundColor": "#141A17",
              "textColor": "#FAF5EE",
              "accentColor": "#D6A354",
              "cardBgColor": "#1C2521"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_garden_artisan",
    "name": "Mẫu 05 · Hải Sản Tươi Sống Bể Kính & Ocean Grill",
    "description": "Nhà hàng hải sản bể kính tươi sống kèm bảng thời giá & tiệc đoàn.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#0F766E",
      "secondaryColor": "#062826",
      "fontFamily": "Inter",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#FFFFFF",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navglassminimal_1",
              "node_bannerseafood_2",
              "node_aboutcollagesignature_3",
              "node_menuseafood_4",
              "node_highlightprocesssteps_5",
              "node_pricingcombocomparison_6",
              "node_gallerylightboxgrid_7",
              "node_trustreviewsummary_8",
              "node_bookingmultibranchmap_9",
              "node_newspromocarousel_10",
              "node_footersplitmapcta_11"
            ]
          },
          "node_navglassminimal_1": {
            "id": "node_navglassminimal_1",
            "type": "NavGlassMinimal",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "logoUrl": "{{business.logo_url}}",
              "drawerTriggerLabel": "Thực đơn & Bể sống",
              "statusBadge": "Ghe hải sản vừa cập bể sáng nay · 10:00 – 23:00",
              "hotline": "{{business.phone}}",
              "address": "{{business.address}}",
              "featuredDishTag": "Hải sản bơi sống giá tốt hôm nay",
              "featuredDishName": "Tôm Hùm Bông Nha Trang & Cua Hoàng Đế Sống",
              "featuredDishPrice": "195.000đ / 100g",
              "featuredDishImage": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=80",
              "menuItems": [
                {
                  "label": "Câu chuyện thương hiệu",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn đặc sản",
                  "href": "#menu"
                },
                {
                  "label": "Điểm nhấn ẩm thực",
                  "href": "#highlights"
                },
                {
                  "label": "Bảng giá & Set tiệc",
                  "href": "#pricing"
                },
                {
                  "label": "Không gian & Hầm vang",
                  "href": "#gallery"
                },
                {
                  "label": "Đánh giá thực khách",
                  "href": "#reviews"
                }
              ],
              "ctaLabel": "Giữ hải sản & Đặt bàn",
              "ctaHref": "#booking",
              "backgroundColor": "#FFFFFF",
              "textColor": "#0F172A",
              "accentColor": "#0F766E"
            },
            "childrenIds": []
          },
          "node_bannerseafood_2": {
            "id": "node_bannerseafood_2",
            "type": "BannerSeafood",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "CHỢ HẢI SẢN BƠI SỐNG 24 BỂ KÍNH & OCEAN GRILL",
              "titleLine1": "Từ 24 Bể Hải Sản Sống",
              "titleAccent": "Lên Bàn Tiệc Nóng Hổi.",
              "subtitle": "Hải sản bơi sống bắt trực tiếp tại bể kính, cân minh bạch & chế biến 15 vị sốt nóng.",
              "primaryCtaLabel": "Đặt bàn giữ hải sản",
              "secondaryCtaLabel": "Xem bảng thời giá",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1400&q=85",
              "rawBarPillText": "Ghe Cập Bể 06:00 Sáng • Tôm Hùm Bông • Cua Hoàng Đế • Cá Mú Đỏ",
              "depthTag": "Bao Chắc Thịt 1 Đổi 1 • Cân Trừ Rổ Minh Bạch",
              "backgroundColor": "#041B1A",
              "textColor": "#F0FDFA",
              "accentColor": "#14B8A6",
              "aquaColor": "#2DD4BF",
              "menuPreview": [
                {
                  "name": "Le Grand Plateau Royal sur Glace",
                  "price": "€165",
                  "desc": "Gillardeau N°2 oysters, Brittany blue lobster, Alaskan king crab, Hokkaido uni"
                },
                {
                  "name": "Wild Turbot Dry-Aged on the Bone",
                  "price": "€78",
                  "desc": "14-day coastal dry-aged turbot, grower Champagne beurre blanc, sea samphire"
                },
                {
                  "name": "Kristal Caviar & Buckwheat Blinis",
                  "price": "€98",
                  "desc": "30g artisanal caviar, smoked Normandy crème fraîche, Amalfi lemon zest"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutcollagesignature_3": {
            "id": "node_aboutcollagesignature_3",
            "type": "AboutCollageSignature",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "KHÔNG GIAN SẢNH BIỂN & PHÒNG VIP",
              "heading": "Bốn phân khu thưởng thức hải sản thoáng đãng tại {{business.name}}",
              "intro": "Chạm vào từng phân khu để xem sức chứa, tầm nhìn ra khu bể kính trung tâm, sân vườn gió mát hoặc phòng VIP tiếp đối tác.",
              "zones": [
                {
                  "name": "Sảnh Chính Đương Đại",
                  "capacity": "60 – 90 khách",
                  "ambience": "Trần cao thoáng đãng · Ánh sáng vàng ấm",
                  "bestFor": "Gia đình, hẹn hò & nhóm bạn",
                  "amenities": "Gần quầy bể hải sản sống & quầy bar trung tâm",
                  "desc": "Không gian mở lấy cảm hứng từ kiến trúc gỗ tự nhiên kết hợp vách kính lớn đón trọn ánh sáng và cây xanh.",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "name": "Vườn Nhiệt Đới Sân Thượng",
                  "capacity": "40 – 70 khách",
                  "ambience": "Gió trời tự nhiên · Đèn dây lãng mạn",
                  "bestFor": "Tiệc sinh nhật tối, chill cuối tuần & kỷ niệm",
                  "amenities": "Sân khấu Acoustic nhỏ & máy làm mát ngoài trời",
                  "desc": "Tách biệt khỏi ồn ào phố thị với tán cây xanh mát và làn gió dễ chịu, lý tưởng cho những buổi tối thư thái.",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "name": "Hệ Thống 06 Phòng VIP Khép Kín",
                  "capacity": "06 – 30 khách / phòng",
                  "ambience": "Cách âm tuyệt đối · Sang trọng riêng tư",
                  "bestFor": "Tiếp đãi đối tác, ký kết & tiệc gia đình thân mật",
                  "amenities": "Màn hình trình chiếu, âm thanh riêng & Quản gia phục vụ",
                  "desc": "Thiết kế bàn tròn xoay hoặc bàn dài hoàng gia với lối đi kín đáo, đảm bảo sự riêng tư trọn vẹn cho thượng khách.",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "name": "Quầy Chef’s Counter & Wine Bar",
                  "capacity": "14 ghế ngồi trực diện bếp",
                  "ambience": "Thưởng thức trực tiếp màn trình diễn lửa bếp",
                  "bestFor": "Cặp đôi & tín đồ ẩm thực sành vị",
                  "amenities": "Sommelier tư vấn rượu vang theo từng món",
                  "desc": "Ngồi đối diện khu bếp mở để chiêm ngưỡng từng thao tác nướng than, áp chảo và trang trí món ăn tinh xảo.",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn tại phân khu này",
              "ctaHref": "#booking",
              "backgroundColor": "#FFFFFF",
              "textColor": "#0F172A",
              "accentColor": "#0F766E"
            },
            "childrenIds": []
          },
          "node_highlightprocesssteps_5": {
            "id": "node_highlightprocesssteps_5",
            "type": "HighlightProcessSteps",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "CHUẨN MỰC MINH BẠCH HẢI SẢN SỐNG",
              "heading": "Vì sao thực khách sành hải sản tin chọn {{business.name}}?",
              "subtitle": "Xóa bỏ hoàn toàn nỗi lo cân thiếu hay hải sản ngất ướp đá bằng quy trình kiểm chứng trực tiếp tại bàn.",
              "ourColumnTitle": "Chuẩn Bể Sống {{business.name}}",
              "otherColumnTitle": "Quán hải sản thông thường",
              "criteria": [
                {
                  "topic": "Độ tươi nguyên liệu hải sản",
                  "ourStandard": "Bơi sống tại bể oxy tuần hoàn, khách duyệt tại bàn mới chế biến",
                  "commonPractice": "Hải sản cấp đông dài ngày hoặc ướp đá sẵn trong kho"
                },
                {
                  "topic": "Định lượng & Cân đo",
                  "ourStandard": "Cân điện tử minh bạch trừ rổ 100%, in phiếu trọng lượng rõ ràng",
                  "commonPractice": "Cân ước lượng trong bếp hoặc lẫn nước/dây buộc dày"
                },
                {
                  "topic": "Nước dùng & Gia vị nền",
                  "ourStandard": "Ninh chậm 36 giờ từ xương & rau củ hữu cơ, không bột ngọt công nghiệp",
                  "commonPractice": "Sử dụng cốt gia vị tổng hợp và hương liệu tạo ngọt nhanh"
                },
                {
                  "topic": "Dầu chiên & Nhiệt độ bếp",
                  "ourStandard": "Dầu mới mỗi ca phục vụ, nướng trên than trắng Binchotan không khói độc",
                  "commonPractice": "Tái sử dụng dầu chiên nhiều lần, than củi thường dễ ám khói"
                }
              ],
              "sealBadge": "CHỨNG NHẬN BẾP MỞ CHUẨN SẠCH",
              "sealTitle": "Nhật ký kiểm định đầu ngày 05:30 AM",
              "sealText": "Mỗi lô hải sản và rau củ nhập bếp đều có sổ lưu mẫu 24h, kiểm tra độ tươi cảm quan bởi Bếp trưởng trước khi mở cửa đón khách.",
              "sealMetric": "100% Đổi món mới miễn phí nếu thực khách chưa hài lòng hương vị",
              "ctaLabel": "Đặt bàn kiểm chứng ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#FFFFFF",
              "textColor": "#0F172A",
              "accentColor": "#0F766E",
              "featuredCardBgColor": "#062826"
            },
            "childrenIds": []
          },
          "node_pricingcombocomparison_6": {
            "id": "node_pricingcombocomparison_6",
            "type": "PricingComboComparison",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "eyebrow": "TÍNH NHANH NGÂN SÁCH MÂM HẢI SẢN ĐOÀN",
              "heading": "Dự toán chi phí tiệc hải sản gia đình & công ty không lo phát sinh",
              "subtitle": "Chọn số lượng khách và hạng thực đơn hải sản để xem ngay tổng chi phí trọn gói kèm ưu đãi phòng VIP.",
              "tier1Name": "Gói Sum Vầy",
              "tier1PricePerGuest": 450000,
              "tier2Name": "Gói Thương Gia",
              "tier2PricePerGuest": 690000,
              "tier3Name": "Gói Hoàng Gia",
              "tier3PricePerGuest": 1150000,
              "bonusThresholdNote": "Đoàn từ 10 khách trở lên: Miễn phí trang trí bàn tiệc sinh nhật / kỷ niệm & giảm 10% thức uống.",
              "rows": [
                {
                  "feature": "Khai vị & Salad tươi theo mùa",
                  "tier1": "02 Món khai vị tiêu chuẩn",
                  "tier2": "03 Món khai vị + Sashimi cá hồi",
                  "tier3": "Tháp Hải sản Lạnh & Hàu Pháp tươi"
                },
                {
                  "feature": "Hải sản & Món chính lửa than",
                  "tier1": "Tôm sú biển, Cá chẽm hấp Hồng Kông",
                  "tier2": "Tôm càng xanh, Cua thịt Cà Mau, Bò Úc",
                  "tier3": "Tôm Hùm Bông, Bào ngư Hàn Quốc, Wagyu MB7"
                },
                {
                  "feature": "Lẩu đặc sản & Tráng miệng",
                  "tier1": "Lẩu hải sản chua cay & Trái cây mùa",
                  "tier2": "Lẩu cá mú nấu ngót & Panna Cotta",
                  "tier3": "Lẩu Tôm Hùm nấm quý & Bánh Mousse Vàng"
                },
                {
                  "feature": "Không gian & Trang trí bàn tiệc",
                  "tier1": "Sảnh chính hoặc Sân vườn thoáng mát",
                  "tier2": "Ưu tiên Phòng riêng + Hoa tươi bàn tiệc",
                  "tier3": "Phòng VIP Khép kín + Backdrop & Rượu vang"
                },
                {
                  "feature": "Đồ uống đi kèm trong gói",
                  "tier1": "Trà thảo mộc & Nước suối miễn phí",
                  "tier2": "Tặng 01 tháp bia thủ công / 10 khách",
                  "tier3": "Tặng 02 chai Rượu Vang Sommelier / 10 khách"
                }
              ],
              "ctaLabel": "Nhận thực đơn chi tiết & Giữ phòng",
              "ctaHref": "#booking",
              "backgroundColor": "#F0FDFA",
              "textColor": "#0F172A",
              "accentColor": "#0F766E",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_gallerylightboxgrid_7": {
            "id": "node_gallerylightboxgrid_7",
            "type": "GalleryLightboxGrid",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "eyebrow": "THƯ VIỆN HÌNH ẢNH THỰC TẾ",
              "heading": "Cận cảnh bể hải sản sống & những bàn tiệc rực rỡ tại {{business.name}}",
              "subtitle": "Lọc xem theo Không gian sảnh biển, Món đặc sản tôm cua, Hầm vang trắng & Tiệc đoàn.",
              "photos": [
                {
                  "title": "Sảnh chính gỗ ấm & ánh đèn đồng cổ điển",
                  "category": "Không gian",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Tôm hùm bông nướng bơ nhím biển thượng hạng",
                  "category": "Món đặc sản",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Hầm vang hơn 120 nhãn chọn lọc cùng Sommelier",
                  "category": "Hầm vang & Bar",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Thăn ngoại Wagyu áp lửa than trắng Binchotan",
                  "category": "Món đặc sản",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Khu vườn sân thượng đón gió trời về đêm",
                  "category": "Không gian",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Bàn tiệc kỷ niệm bài trí hoa tươi riêng tư",
                  "category": "Tiệc & Sự kiện",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
                }
              ],
              "backgroundColor": "#FFFFFF",
              "textColor": "#0F172A",
              "accentColor": "#0F766E"
            },
            "childrenIds": []
          },
          "node_trustreviewsummary_8": {
            "id": "node_trustreviewsummary_8",
            "type": "TrustReviewSummary",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "ĐÁNH GIÁ TỪ TÍN ĐỒ HẢI SẢN",
              "heading": "Hơn 3.600+ Thực Khách Xác Thực 4.9★ Cho Độ Tươi & Cân Đo Minh Bạch",
              "overallScore": "4.9",
              "totalReviewsText": "Dựa trên 3.680+ đánh giá trên Google Maps, TripAdvisor & Hội Review Hải Sản",
              "highlightBadge": "99% Hài lòng về độ tươi chắc thịt & cân đúng ký",
              "reviews": [
                {
                  "author": "Anh Trọng Hiếu · Quận 1",
                  "platform": "Google Maps · 5.0★",
                  "dishOrdered": "Tôm Hùm Bông 1.3kg & Cá Mú Đỏ Hấp Hồng Kông",
                  "comment": "Nhân viên vớt tôm đang bơi ra cân điện tử trừ rổ rõ ràng từng gram ngay tại bàn. Đầu tôm nấu cháo hạt sen ngọt lịm, thân nướng phô mai cực đỉnh."
                },
                {
                  "author": "Chị Mai Hương · TP. Thủ Đức",
                  "platform": "Facebook Review · 5.0★",
                  "dishOrdered": "Combo Hải Sản Gia Đình 8 Người",
                  "comment": "Cua Cà Mau dây buộc siêu mảnh hầu như không đáng kể, thịt chắc nịch ngọt tự nhiên. Sân vườn buổi tối gió mát rượi, giá quá hợp lý."
                },
                {
                  "author": "Anh Quốc Tuấn · Giám đốc Kinh doanh",
                  "platform": "TripAdvisor · 5.0★",
                  "dishOrdered": "Phòng VIP Tiếp Khách & Cua Hoàng Đế",
                  "comment": "Tiếp đoàn khách Nhật tại phòng VIP rất sang trọng, miễn phí phòng riêng và có xuất hóa đơn VAT điện tử ngay khi thanh toán."
                }
              ],
              "backgroundColor": "#F0FDFA",
              "textColor": "#0F172A",
              "accentColor": "#0F766E",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_bookingmultibranchmap_9": {
            "id": "node_bookingmultibranchmap_9",
            "type": "BookingMultiBranchMap",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "eyebrow": "HỆ THỐNG CƠ SỞ & BÃI ĐỖ Ô TÔ RỘNG RÃI",
              "heading": "Chọn chi nhánh {{business.name}} gần nhất để giữ bàn & hải sản",
              "subtitle": "Xem mặt tiền nhận diện, số phòng VIP trống và bản đồ chỉ đường tới từng cơ sở.",
              "branches": [
                {
                  "name": "Cơ sở 01 · Trung Tâm Quận 1",
                  "badge": "Flagship & Hầm Vang",
                  "capacity": "Sức chứa 180 khách · 06 Phòng VIP riêng",
                  "specialty": "Bể hải sản sống trung tâm & Quầy nướng Binchotan",
                  "address": "{{business.address}}",
                  "phone": "{{business.phone}}",
                  "hours": "10:30 – 22:30 (Mở cửa cả tuần)",
                  "parking": "Bãi đỗ ô tô miễn phí 25 xe · Có Valet Parking",
                  "facadeImage": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Ho%20Chi%20Minh%20City&t=&z=14&ie=UTF8&iwloc=&output=embed"
                },
                {
                  "name": "Cơ sở 02 · Sân Vườn Thảo Điền",
                  "badge": "Vườn Ven Sông & Rooftop",
                  "capacity": "Sức chứa 220 khách · Sân vườn thoáng mát",
                  "specialty": "Sân khấu Acoustic tối Thứ 6 – CN & Tiệc sinh nhật ngoài trời",
                  "address": "28 Xuân Thủy, Thảo Điền, TP. Thủ Đức",
                  "phone": "{{business.phone}}",
                  "hours": "11:00 – 23:00 (Acoustic tối Thứ 6 – CN)",
                  "parking": "Bãi ô tô rộng trước sảnh · Bến du thuyền kế cận",
                  "facadeImage": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Thao%20Dien%20Ho%20Chi%20Minh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                },
                {
                  "name": "Cơ sở 03 · Khu Đô Thị Phú Mỹ Hưng",
                  "badge": "Sảnh Tiệc Gia Đình & VIP",
                  "capacity": "Sức chứa 160 khách · Có góc vui chơi trẻ em",
                  "specialty": "Phòng tiệc bàn tròn xoay 12–30 khách & Menu Gia đình",
                  "address": "105 Tôn Dật Tiên, Hồ Bán Nguyệt, Quận 7",
                  "phone": "{{business.phone}}",
                  "hours": "10:00 – 22:30 (Có khu vui chơi trẻ em)",
                  "parking": "Hầm đỗ ô tô trực tiếp · Thang máy riêng lên phòng VIP",
                  "facadeImage": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Crescent%20Mall%20District%207&t=&z=14&ie=UTF8&iwloc=&output=embed"
                }
              ],
              "directionsLabel": "Mở chỉ đường Google Maps",
              "callCtaLabel": "Gọi lễ tân giữ bàn",
              "backgroundColor": "#FFFFFF",
              "textColor": "#0F172A",
              "accentColor": "#0F766E",
              "cardBgColor": "#F8FAFC"
            },
            "childrenIds": []
          },
          "node_newspromocarousel_10": {
            "id": "node_newspromocarousel_10",
            "type": "NewsPromoCarousel",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "VOUCHER HẢI SẢN & ĐẶC QUYỀN ĐẶT TRƯỚC",
              "heading": "Săn Mã Ưu Đãi Hải Sản Tươi Sống Tuần Này Tại {{business.name}}",
              "subtitle": "Sao chép mã voucher bên dưới khi đặt bàn trực tuyến để giảm ngay 15% bữa trưa hoặc miễn phí phòng VIP.",
              "highlightNote": "Áp dụng đồng thời tích điểm thành viên · Hỗ trợ giữ ưu đãi trước tới 14 ngày",
              "promos": [
                {
                  "discountBig": "GIẢM 15%",
                  "stubSub": "TỔNG HÓA ĐƠN",
                  "title": "Ưu đãi Đặt bàn Trưa Thứ 2 – Thứ 6 cho nhóm từ 4 khách",
                  "condition": "Áp dụng khung giờ 11:00 – 14:00 · Không giới hạn món hải sản bơi sống tại bể & tặng kèm tráng miệng theo mùa.",
                  "expiry": "11:00 – 14:00 (Thứ 2 – Thứ 6) · Còn 18 vé tuần này",
                  "audience": "Nhóm từ 4 khách",
                  "locationTag": "Toàn hệ thống chi nhánh",
                  "code": "TRUABIEN15",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "TẶNG VANG",
                  "stubSub": "TRỊ GIÁ 890K",
                  "title": "Tiệc Sinh Nhật & Kỷ Niệm — Tặng Vang Chile hoặc Hoa Tươi Bàn Tiệc",
                  "condition": "Tặng 01 chai Vang Trắng/Đỏ nhập khẩu hoặc gói setup nến, hoa tươi & bánh kem thủ công khi đặt bàn trước 24 giờ.",
                  "expiry": "Áp dụng cả tuần · Đặt trước tối thiểu 24h",
                  "audience": "Tiệc Sinh nhật & Kỷ niệm",
                  "locationTag": "Sảnh chính · Sân vườn · Phòng VIP",
                  "code": "SINHNHATVIP",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "0Đ PHÒNG",
                  "stubSub": "MIỄN PHỤ THU VIP",
                  "title": "Đặc Quyền Tiệc Doanh Nghiệp — Miễn 100% Phí Phòng VIP Khép Kín",
                  "condition": "Miễn phí 3 giờ sử dụng phòng riêng cách âm, màn chiếu LED, âm thanh hội nghị và hỗ trợ xuất hóa đơn VAT điện tử.",
                  "expiry": "Giới hạn 10 đoàn/tuần · Giữ phòng sớm",
                  "audience": "Đoàn từ 08 – 30 khách",
                  "locationTag": "Hệ thống 06 Phòng VIP riêng",
                  "code": "PHONGVIP0D",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "MUA 1 TẶNG 1",
                  "stubSub": "SUNSET & JAZZ",
                  "title": "Đêm Nhạc Acoustic & Sunset Cocktail Thứ Tư — Thứ Sáu Hàng Tuần",
                  "condition": "Mua 1 tặng 1 toàn bộ danh mục Signature Cocktail, Mocktail thảo mộc & Vang ly khi thưởng thức nhạc sống buổi tối.",
                  "expiry": "17:30 – 20:30 (Thứ 4 & Thứ 6 hàng tuần)",
                  "audience": "Cặp đôi & Nhóm bạn",
                  "locationTag": "Khu Sân vườn & Wine Bar",
                  "code": "SUNSETVIP",
                  "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80"
                }
              ],
              "ctaLabel": "Áp mã & Giữ bàn ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#062826",
              "textColor": "#F0FDFA",
              "accentColor": "#14B8A6"
            },
            "childrenIds": []
          },
          "node_footersplitmapcta_11": {
            "id": "node_footersplitmapcta_11",
            "type": "FooterSplitMapCta",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "brandBio": "Hệ thống Nhà hàng Hải sản Tươi sống Bể kính & Ocean Grill — Cam kết cân minh bạch, bao chắc thịt 1 đổi 1 và phục vụ tận tâm.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "Thứ 2 – Chủ Nhật: 10:00 – 23:00 (Phục vụ xuyên trưa & tối)",
              "amenitiesList": "Đỗ ô tô miễn phí | Xuất hóa đơn VAT điện tử | Phòng VIP cách âm | Wifi tốc độ cao | Ghế trẻ em",
              "paymentMethods": "Visa · Mastercard · JCB · Apple Pay · VietQR Chuyển khoản",
              "qrCardTitle": "Quét mã xem Thời Giá Bể Sống Hôm Nay",
              "qrCardSub": "Cập nhật bảng giá tôm hùm, cua biển theo ngày và nhận voucher giảm 15% qua Zalo OA.",
              "qrCodeText": "LIVE SEAFOOD · E-MENU",
              "qrCtaLabel": "Đặt bàn giữ hải sản",
              "qrCtaHref": "#booking",
              "copyright": "© 2026 {{business.name}} Live Seafood & Grill. Bảo lưu mọi quyền.",
              "backgroundColor": "#041B1A",
              "textColor": "#F0FDFA",
              "accentColor": "#14B8A6"
            },
            "childrenIds": []
          },
          "node_menuseafood_4": {
            "id": "node_menuseafood_4",
            "type": "MenuSeafood",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "BẢNG THỜI GIÁ HẢI SẢN BƠI SỐNG 24 BỂ KÍNH",
              "heading": "Chọn hải sản tươi tại bể kính & kiểu chế biến theo khẩu vị bàn tiệc",
              "subheading": "Giá niêm yết cập nhật mỗi sáng · Cân điện tử trừ sạch nước trước mắt thực khách · Miễn phí công chế biến kiểu đầu tiên.",
              "allFilterLabel": "Tất cả bể",
              "ctaLabel": "Đặt trước hải sản sống cho bữa tối",
              "ctaHref": "#booking",
              "backgroundColor": "#061423",
              "textColor": "#ECF6FF",
              "accentColor": "#2DD4BF",
              "cardBgColor": "#0C2238"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_japanese_omakase",
    "name": "Mẫu 06 · Nhật Bản Sushi Omakase & Sake Bar",
    "description": "Phong cách Wabi-Sabi tối giản cho quầy Sushi Omakase & Sake Bar.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#DC2626",
      "secondaryColor": "#0C0D10",
      "fontFamily": "Georgia",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#0C0D10",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navfloatingpill_1",
              "node_bannerjapanese_2",
              "node_aboutsplitstory_3",
              "node_menujapanese_4",
              "node_highlightchefstory_5",
              "node_pricingomakasetasting_6",
              "node_galleryfilmstrip_7",
              "node_trustawardspress_8",
              "node_bookingconciergesplit_9",
              "node_newseventschedule_10",
              "node_footerdefault_11"
            ]
          },
          "node_navfloatingpill_1": {
            "id": "node_navfloatingpill_1",
            "type": "NavFloatingPill",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "tagline": "EDOMAE OMAKASE & SAKE LOUNGE",
              "leftMenu": [
                {
                  "label": "Triết lý Shun",
                  "href": "#about"
                },
                {
                  "label": "Tuyệt phẩm Nigiri",
                  "href": "#menu"
                },
                {
                  "label": "Itamae",
                  "href": "#highlights"
                }
              ],
              "rightMenu": [
                {
                  "label": "Set Omakase",
                  "href": "#pricing"
                },
                {
                  "label": "Quầy Hinoki",
                  "href": "#gallery"
                },
                {
                  "label": "Sự kiện Sake",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt ghế Hinoki",
              "ctaHref": "#booking",
              "textColor": "#F4F4F5",
              "wrapperBg": "#0C0D10",
              "pillBg": "#161922",
              "accentColor": "#DC2626"
            },
            "childrenIds": []
          },
          "node_bannerjapanese_2": {
            "id": "node_bannerjapanese_2",
            "type": "BannerJapanese",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "estText": "HINOKI • 14 GHẾ",
              "verticalKanji": "鮨・旬の極み",
              "sealChar": "鮨",
              "eyebrow": "01 / 旬 SHUN • TUYỂN CHỌN TOYOSU",
              "titleLine1": "Tinh Hoa Sushi Edomae",
              "titleLine2": "Bên Quầy Gỗ Hinoki.",
              "subtitle": "Hải sản Hokkaido tuyển chọn theo mùa, Itamae nắm trực tiếp trên quầy gỗ Hinoki cổ.",
              "primaryCtaLabel": "Đặt ghế Omakase",
              "secondaryCtaLabel": "Xem lộ trình món",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=85",
              "badgeCaption": "Quầy Gỗ Bách Hinoki 14 Ghế • Giấm Đỏ Akazu Ủ 3 Năm",
              "seasonNote": "Mùa Đông • Cá Ngừ Otoro & Nhum Hokkaido",
              "backgroundColor": "#F4EFE6",
              "textColor": "#191816",
              "accentColor": "#B92E25",
              "menuPreview": [
                {
                  "name": "Omakase 16-Course Shun Kaiseki",
                  "price": "¥28,000",
                  "desc": "Daily Toyosu auction seafood served piece-by-piece at the Hinoki counter"
                },
                {
                  "name": "Aged Hon-Maguro Otoro & Bafun Uni",
                  "price": "¥5,200",
                  "desc": "14-day aged bluefin belly, Hokkaido sea urchin, aged akazu shari"
                },
                {
                  "name": "Uji Ceremonial Matcha Warabimochi",
                  "price": "¥1,900",
                  "desc": "Hand-kneaded bracken starch, roasted soybean kinako, kuromitsu"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutsplitstory_3": {
            "id": "node_aboutsplitstory_3",
            "type": "AboutSplitStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "TRIẾT LÝ SHUN (旬) & WABI-SABI",
              "heading": "Thuận theo bốn mùa Nhật Bản — Chỉ phục vụ nguyên liệu ở độ rực rỡ nhất",
              "paragraph1": "Trong văn hóa ẩm thực Nhật Bản, “Omakase” có nghĩa là “Xin gửi trọn niềm tin cho Đầu bếp”. Tại {{business.name}}, thực đơn thay đổi mỗi tuần dựa trên ba chuyến bay vận chuyển hải sản tươi lạnh trực tiếp từ Toyosu (Tokyo) và Sapporo (Hokkaido).",
              "paragraph2": "Quầy bar chính được chế tác nguyên khối từ gỗ bách Hinoki 200 năm tuổi tỏa hương thơm dịu thanh tịnh, nơi chỉ đón tối đa 14 thực khách mỗi ca để Itamae chăm chút từng miếng Nigiri trong vòng 3 giây vàng.",
              "imageUrl": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
              "badgeValue": "03 Chuyến/Tuần",
              "badgeLabel": "Bay thẳng từ Toyosu",
              "facts": [
                {
                  "text": "Cơm Shari nấu bằng nước khoáng mềm Phú Sĩ & giấm đỏ Akazu ủ 3 năm"
                },
                {
                  "text": "Củ Wasabi tươi vùng Shizuoka mài trực tiếp trên bàn mài da cá nhám"
                },
                {
                  "text": "04 Phòng Tatami khép kín nhìn ra vườn sỏi Zen yên tĩnh cho tiệc tiếp khách"
                }
              ],
              "ctaLabel": "Đặt lịch trải nghiệm Omakase",
              "ctaHref": "#booking",
              "founderName": "Itamae Kenji Sato",
              "founderRole": "Head Sushi Master — 22 năm kinh nghiệm tại Ginza",
              "accentColor": "#DC2626",
              "backgroundColor": "#0C0D10",
              "textColor": "#F4F4F5",
              "cardBgColor": "#161922"
            },
            "childrenIds": []
          },
          "node_highlightchefstory_5": {
            "id": "node_highlightchefstory_5",
            "type": "HighlightChefStory",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "NGHI THỨC ITAMAE TẠI BÀN",
              "heading": "Ba Năm Luyện Nấu Cơm, Tám Năm Luyện Dao — Một Khoảnh Khắc Trao Tay",
              "story": "Không dùng thực đơn đóng khung cố định, Bếp trưởng Kenji Sato quan sát nhịp thưởng thức và sở thích của từng vị khách ngồi trước quầy để điều chỉnh lượng cơm, độ cay của Wasabi và nhiệt độ từng lát cá ngay trong tích tắc.",
              "quote": "“Ichigo Ichie (一期一会) — Mỗi cuộc gặp gỡ bên quầy gỗ Hinoki là duy nhất trong đời, nên từng nắm Sushi phải đạt tới sự hoàn mỹ không tì vết.”",
              "chefName": "Itamae Kenji Sato — Master of Edomae Sushi",
              "chefImage": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80",
              "accentColor": "#DC2626",
              "backgroundColor": "#0C0D10",
              "textColor": "#F4F4F5",
              "cardBgColor": "#161922"
            },
            "childrenIds": []
          },
          "node_pricingomakasetasting_6": {
            "id": "node_pricingomakasetasting_6",
            "type": "PricingOmakaseTasting",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "eyebrow": " LỘ TRÌNH OMAKASE TRƯA & TỐI",
              "heading": "Chọn hành trình Omakase theo mùa tại {{business.name}}",
              "subtitle": "Nguyên liệu được chuẩn bị riêng theo số lượng khách đặt trước để đảm bảo độ tươi tuyệt đối.",
              "lunchLabel": "Omakase Trưa · HANA (12 Món)",
              "lunchPrice": "1.290.000đ",
              "lunchTime": "11:30 – 14:00 (Khai vị Zensai · 7 Nigiri · Súp Miso · Tamago · Matcha)",
              "dinnerLabel": "Omakase Tối Thượng Hạng · KIWAMI (18 Món)",
              "dinnerPrice": "2.690.000đ",
              "dinnerTime": "Ca 1: 18:00 | Ca 2: 20:15 (Bao gồm Otoro, Bafun Uni, Bào Ngư & Wagyu A5)",
              "winePairingLabel": "Kikisake-shi Sake Pairing 04 chén Junmai Daiginjo (+650.000đ / khách)",
              "courses": [
                {
                  "step": "Thức 01 · Sakizuke & Sashimi Mùa",
                  "dishName": "Đậu Hũ Mè Đen Thủ Công & 3 Loại Sashimi Biển Sâu",
                  "desc": "Mở màn thanh khiết đánh thức vị giác cùng nước tương ủ gỗ tuyết tùng.",
                  "tierTag": "Phục vụ cả Hana & Kiwami"
                },
                {
                  "step": "Thức 02 · Yakimono Lửa Than",
                  "dishName": "Cá Tuyết Đen Nướng Tương Saikyo Miso & Bào Ngư Hấp Sake",
                  "desc": "Hương thơm dịu ngọt của tương trắng Kyoto nướng xém cạnh trên than trắng.",
                  "tierTag": "Phục vụ cả Hana & Kiwami"
                },
                {
                  "step": "Thức 03 · Tuyệt Phẩm Edomae Nigiri",
                  "dishName": "Chuỗi 8–10 Nắm Nigiri Thượng Hạng (Chutoro · Otoro · Uni · Botan Ebi)",
                  "desc": "Itamae nắm trực tiếp và đặt lên đĩa gốm Arita theo thứ tự từ thanh nhẹ đến đậm đà.",
                  "tierTag": "Đặc quyền Otoro & Uni ở gói Kiwami"
                },
                {
                  "step": "Thức 04 · Món Nóng Wagyu & Súp Đỏ",
                  "dishName": "Thăn Nội Bò Wagyu A5 Miyazaki & Súp Miso Đỏ Nghêu Shijimi",
                  "desc": "Cân bằng nhiệt độ ấm áp trước khi khép lại hành trình món mặn.",
                  "tierTag": "Đặc quyền gói Tối Kiwami"
                },
                {
                  "step": "Thức 05 · Kanmi & Trà Đạo Uji",
                  "dishName": "Bánh Trứng Castella Tamagoyaki, Kem Yuzu & Matcha Đánh Tay",
                  "desc": "Bánh trứng nướng 90 phút mịn như bông lan cùng chén trà xanh Uji Kyoto.",
                  "tierTag": "Phục vụ cả Hana & Kiwami"
                }
              ],
              "ctaLabel": "Đặt chỗ Omakase ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#13151C",
              "textColor": "#F4F4F5",
              "accentColor": "#DC2626"
            },
            "childrenIds": []
          },
          "node_galleryfilmstrip_7": {
            "id": "node_galleryfilmstrip_7",
            "type": "GalleryFilmstrip",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Không Gian Tĩnh Lặng Của Gỗ Tuyết Tùng, Đá Cuội & Ánh Sáng Zen",
              "frames": [
                {
                  "url": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
                  "cap": "Quầy Hinoki nguyên khối 14 ghế trực diện Itamae"
                },
                {
                  "url": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80",
                  "cap": "Nghệ thuật trình bày Nigiri trên gốm thủ công Bizen"
                },
                {
                  "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
                  "cap": "Phòng Tatami cửa trượt Shoji riêng tư tiếp đón đối tác Nhật"
                }
              ],
              "backgroundColor": "#0C0D10",
              "textColor": "#F4F4F5",
              "accentColor": "#DC2626",
              "cardBorderColor": "rgba(220, 38, 38, 0.35)"
            },
            "childrenIds": []
          },
          "node_trustawardspress_8": {
            "id": "node_trustawardspress_8",
            "type": "TrustAwardsPress",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "CHỨNG NHẬN NGHỆ NHÂN NHẬT BẢN",
              "heading": "Chuẩn Mực Nhật Bản Đích Thực Tại {{business.name}}",
              "awards": [
                {
                  "title": "Japanese Food Supporter Certified (MAFF)"
                },
                {
                  "title": "Michelin Selected Japanese Omakase"
                },
                {
                  "title": "SSI Certified Sake Sommelier Lounge"
                },
                {
                  "title": "Top Luxury Omakase Counter 2026"
                }
              ],
              "accentColor": "#DC2626",
              "backgroundColor": "#13151C",
              "textColor": "#F4F4F5",
              "cardBgColor": "#1A1E29"
            },
            "childrenIds": []
          },
          "node_bookingconciergesplit_9": {
            "id": "node_bookingconciergesplit_9",
            "type": "BookingConciergeSplit",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "eyebrow": "ĐẶT GHẾ OMAKASE THEO CA PHỤC VỤ",
              "heading": "Giữ ghế Quầy Hinoki hoặc Phòng Tatami riêng tại {{business.name}}",
              "subtitle": "Do số lượng ghế giới hạn 14 chỗ/ca để chuẩn bị hải sản bay trong ngày, quý khách vui lòng chọn trước ca giờ và lưu ý dị ứng hải sản sống.",
              "seatingZones": "Quầy Hinoki Counter (14 Ghế) | Phòng Tatami Kyoto (4–8 Khách) | Phòng VIP Ginza (10–16 Khách) | Quầy Sake & Yakitori Bar",
              "conciergePerk": "Mời chén Sake chào mừng từ thùng gỗ Kagamibiraki · Vui lòng hạn chế dùng nước hoa đậm mùi tại quầy Hinoki",
              "hotline": "{{business.phone}}",
              "submitLabel": "Xác nhận giữ ghế Omakase",
              "backgroundColor": "#0C0D10",
              "textColor": "#F4F4F5",
              "accentColor": "#DC2626"
            },
            "childrenIds": []
          },
          "node_newseventschedule_10": {
            "id": "node_newseventschedule_10",
            "type": "NewsEventSchedule",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "SỰ KIỆN XẺ CÁ NGỪ & ĐÊM THỬ RƯỢU SAKE",
              "heading": "Lịch Trình Diễn Ẩm Thực Nhật Bản Đặc Biệt Tại {{business.name}}",
              "subheading": "Đặt chỗ sớm qua {{business.phone}} để chiêm ngưỡng màn xẻ cá ngừ vây xanh Honmaguro nguyên con 80kg đầu tháng.",
              "events": [
                {
                  "day": "21",
                  "month": "TH12",
                  "weekday": "THỨ BẢY",
                  "time": "18:30 – 21:30",
                  "tag": "Maguro Kaitai Show",
                  "venue": "Quầy Chính Hinoki Counter",
                  "host": "Itamae Kenji Sato & Đội ngũ Bếp Nhật",
                  "seatStatus": "Chỉ còn 04 ghế quầy",
                  "title": "Đêm Trình Diễn Xẻ Cá Ngừ Vây Xanh Honmaguro 80kg Trực Tiếp",
                  "desc": "Thưởng thức phần thịt Nakaochi cạo trực tiếp từ xương cá ngừ vừa xẻ tươi rói ngay tại quầy.",
                  "perk": "Tặng 01 phần Toro Tartare trứng cá tầm cho mọi thực khách đặt Set Kiwami",
                  "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80"
                },
                {
                  "day": "26",
                  "month": "TH12",
                  "weekday": "THỨ NĂM",
                  "time": "19:00 – 22:00",
                  "tag": "Sake Brewery Night",
                  "venue": "Sake Lounge & Phòng Tatami",
                  "host": "Nghệ nhân nấu rượu Toji từ Niigata",
                  "seatStatus": "Đang nhận đặt chỗ",
                  "title": "Đêm Thưởng Thức 06 Dòng Sake Mùa Đông Hiếm Shiboritate",
                  "desc": "Khám phá dòng Sake tươi vừa ép đầu mùa đông kết hợp thực đơn Yakitori nướng than trắng.",
                  "perk": "Tặng chén gốm Ochoko thủ công mang về cho khách tham dự",
                  "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80"
                }
              ],
              "ctaLabel": "Giữ Ghế Tham Dự",
              "ctaHref": "#booking",
              "accentColor": "#DC2626",
              "backgroundColor": "#13151C",
              "textColor": "#F4F4F5",
              "cardBgColor": "#1A1E29"
            },
            "childrenIds": []
          },
          "node_footerdefault_11": {
            "id": "node_footerdefault_11",
            "type": "FooterDefault",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "copyright": "© 2026 {{business.name}} Edomae Sushi Omakase & Sake Bar — {{business.address}} | Concierge: {{business.phone}}",
              "backgroundColor": "#07080A",
              "textColor": "#A1A1AA"
            },
            "childrenIds": []
          },
          "node_menujapanese_4": {
            "id": "node_menujapanese_4",
            "type": "MenuJapanese",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "verticalSeasonLabel": "旬の味覚 · SHUN OMAKASE HINOKI",
              "eyebrow": "お品書き · TUYỆT PHẨM TRÊN QUẦY GỖ HINOKI",
              "heading": "Tinh Hoa Sushi Edomae & Mỹ Vị Kaiseki Tại {{business.name}}",
              "subheading": "Từng lát cắt chuẩn xác tới từng milimet đi kèm dấu triện đỏ khuyến nghị từ Bếp trưởng Itamae.",
              "stampChar": "薦",
              "items": [
                {
                  "name": "Honmaguro Otoro Nigiri — Bụng Cá Ngừ Vây Xanh Ủ Lạnh",
                  "jpName": "大間産 本鮪大トロ",
                  "price": "420.000đ / 2貫",
                  "origin": "Vùng biển Oma Aomori · Ủ Jukusei 7 ngày",
                  "chefPick": true,
                  "desc": "Phần bụng béo mịn như tuyết đầu mùa của cá ngừ vây xanh tự nhiên, khứa nhẹ 18 đường dao li ti tan ngay khi chạm đầu lưỡi.",
                  "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Bafun Uni & Ikura — Nhím Biển Đỏ Hokkaido & Trứng Cá Hồi",
                  "jpName": "北海道産 馬糞雲丹といくら",
                  "price": "780.000đ",
                  "origin": "Đảo Rishiri Hokkaido · Đấu giá sáng sớm",
                  "chefPick": true,
                  "desc": "Vị ngọt kem béo ngậy đặc trưng của nhím biển ăn tảo bẹ Kombu hòa cùng trứng cá hồi ướp rượu Mirin.",
                  "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Wagyu A5 Miyazaki Sumibiyaki — Bò Nhật Nướng Than Trắng",
                  "jpName": "宮崎牛A5 炭火焼き",
                  "price": "1.150.000đ",
                  "origin": "Bò đen Nhật Bản BMS 11 · Muối tuyết Okinawa",
                  "chefPick": true,
                  "desc": "Áp nhanh trên than trắng Kishu Binchotan tạo lớp vỏ thơm khói thanh khiết, chấm muối biển đảo Okinawa và Wasabi tươi.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "name": "Awabi Sakamushi — Bào Ngư Đen Hấp Rượu Sake 6 Giờ",
                  "jpName": "黒鮑 酒蒸し 肝ソース",
                  "price": "890.000đ",
                  "origin": "Bào ngư Chiba · Sốt gan bào ngư Kimo-dare",
                  "chefPick": false,
                  "desc": "Hấp chậm cùng rượu Sake nguyên chất suốt 6 giờ giúp thịt bào ngư mềm dẻo, chấm sốt gan bào ngư béo đậm.",
                  "image": "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=1200&q=80"
                }
              ],
              "ctaLabel": "Giữ ghế thưởng thức trực tiếp",
              "ctaHref": "#booking",
              "backgroundColor": "#F6F1E7",
              "textColor": "#1C1917",
              "accentColor": "#B91C1C",
              "cardBgColor": "#FBF8F2"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_korean_bbq_hotpot",
    "name": "Mẫu 07 · Lẩu Nướng Không Khói BBQ & Hotpot",
    "description": "Bố cục giàu năng lượng cho Lẩu Nướng BBQ, chốt bàn nhóm & ưu đãi.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#E11D48",
      "secondaryColor": "#161210",
      "fontFamily": "Inter",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#161210",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navdoublebar_1",
              "node_bannerizakaya_2",
              "node_aboutcollagesignature_3",
              "node_menuizakaya_4",
              "node_highlightbentogrid_5",
              "node_pricingbuffettiers_6",
              "node_mosaic5_7",
              "node_trustreviewsummary_8",
              "node_bookingmultibranchmap_9",
              "node_newspromocarousel_10",
              "node_footersplitmapcta_11"
            ]
          },
          "node_navdoublebar_1": {
            "id": "node_navdoublebar_1",
            "type": "NavDoubleBar",
            "parentId": "root",
            "props": {
              "openHours": "🔥 KHUYẾN MÃI HOT: ĐI 4 TÍNH 3 CẢ TUẦN · Mở cửa 10:30 – 23:30",
              "addressText": "{{business.address}}",
              "hotline": "{{business.phone}}",
              "brandName": "{{business.name}}",
              "logoUrl": "{{business.logo_url}}",
              "menuItems": [
                {
                  "label": "Không gian",
                  "href": "#about"
                },
                {
                  "label": "Menu Thịt & Lẩu",
                  "href": "#menu"
                },
                {
                  "label": "Giá Buffet",
                  "href": "#pricing"
                },
                {
                  "label": "Review 4.9★",
                  "href": "#reviews"
                },
                {
                  "label": "Chi nhánh",
                  "href": "#booking"
                },
                {
                  "label": "Săn Voucher",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Giữ bàn Đi 4 Tính 3",
              "ctaHref": "#booking",
              "topBarBg": "#E11D48",
              "topBarTextColor": "#FFFFFF",
              "backgroundColor": "#161210",
              "textColor": "#FAF5F0",
              "accentColor": "#E11D48"
            },
            "childrenIds": []
          },
          "node_bannerizakaya_2": {
            "id": "node_bannerizakaya_2",
            "type": "BannerIzakaya",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "bgWatermark": "BBQ • HOTPOT • SOJU • BINCHOTAN",
              "eyebrow": "NƯỚNG KHÔNG KHÓI • LẨU 2 NGĂN MALA",
              "titleLine1": "XÈO XÈO LỬA ĐỎ,",
              "titleAccent": "THỊT NƯỚNG SỐT LÊ",
              "titleLine3": "& LẨU NÓNG HỔI.",
              "subtitle": "Thả ga 65+ món sườn bò Mỹ nướng than hồng, hải sản tươi & lẩu uyên ương hai ngăn.",
              "primaryCtaLabel": "Giữ bàn Đi 4 Tính 3",
              "secondaryCtaLabel": "Xem menu thịt & lẩu",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=85",
              "secondaryImage": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80",
              "ratingScore": "4.9 ★ TOP 1 LẨU NƯỚNG",
              "ratingCaption": "5.400+ Hội bạn & Văn phòng bình chọn",
              "dishTag": "Buffet Chỉ Từ 269K • Đón Khách Tới 23:30",
              "backgroundColor": "#161210",
              "textColor": "#FAF5F0",
              "accentColor": "#E11D48",
              "menuPreview": [
                {
                  "name": "Binchotan Tare Chicken Thigh & Tsukune Set",
                  "price": "$19",
                  "desc": "Free-range yakitori glazed in 12-year master tare, cured organic egg yolk, sansho pepper"
                },
                {
                  "name": "Crispy Wagyu Katsu Sando & Mustard Slaw",
                  "price": "$28",
                  "desc": "Panko-crusted A4 ribeye, toasted Hokkaido milk shokupan, house tonkatsu reduction"
                },
                {
                  "name": "Yuzu Kosho Highball & Junmai Draft Flight",
                  "price": "$16",
                  "desc": "Ultra-carbonated Japanese whisky highball + seasonal unpasteurized nama-zake pour"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutcollagesignature_3": {
            "id": "node_aboutcollagesignature_3",
            "type": "AboutCollageSignature",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "HÚT KHÓI ÂM BÀN HIỆN ĐẠI · ĐI ĂN NƯỚNG KHÔNG LO ÁM MÙI",
              "heading": "Không gian tụ tập & liên hoan cực chất tại {{business.name}}",
              "intro": "Từ bàn tròn 4–6 người ấm cúng đến dãy bàn dài liên hoan phòng ban 40 người máy lạnh mát rượi, nhân viên thay vỉ nướng liên tục tận bàn.",
              "zones": [
                {
                  "name": "Khu Bàn Nướng Hút Khói Âm Bàn Chuẩn Seoul",
                  "capacity": "120 khách · Bàn 4–6 ghế",
                  "ambience": "Sôi động · Nhạc K-Indie trẻ trung · Mát lạnh",
                  "bestFor": "Nhóm bạn thân, hẹn hò & đồng nghiệp ăn trưa",
                  "amenities": "Ống hút khói công suất cao ngay mặt vỉ, không bám mùi lên tóc & áo sơ mi",
                  "desc": "Thiết kế ghế nệm da rộng rãi có hộc cất túi xách bên dưới, thoải mái nướng thịt suốt 2 tiếng mà trang phục vẫn thơm tho.",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "name": "Dãy Bàn Dài Party & Liên Hoan Công Ty",
                  "capacity": "20 – 60 khách / khu",
                  "ambience": "Kết nối rộn ràng · Ghép bàn linh hoạt",
                  "bestFor": "Tiệc tất niên, sinh nhật team & liên hoan tổng kết tháng",
                  "amenities": "Tặng loa kéo/màn chiếu mini & hỗ trợ treo standee chúc mừng miễn phí",
                  "desc": "Khu vực riêng biệt dễ dàng nâng ly chúc mừng tập thể mà không ảnh hưởng các bàn xung quanh.",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80"
                },
                {
                  "name": "Quầy Line Panchan, Rau Cuốn & 18 Loại Sốt Chấm",
                  "capacity": "Tự chọn không giới hạn",
                  "ambience": "Rực rỡ sắc màu · Châm mới liên tục",
                  "bestFor": "Tự pha công thức nước chấm thần thánh theo gu riêng",
                  "amenities": "Kimchi cải thảo muối mới, tokbokki phô mai, cơm trộn, salad & kem tráng miệng",
                  "desc": "Quầy tự chọn mở rộng ngay trung tâm sảnh với bảng hướng dẫn 5 công thức pha sốt chấm thịt nướng và đồ nhúng lẩu cực cuốn.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn liên hoan ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#FFF8F3",
              "textColor": "#1C1917",
              "accentColor": "#E11D48"
            },
            "childrenIds": []
          },
          "node_highlightbentogrid_5": {
            "id": "node_highlightbentogrid_5",
            "type": "HighlightBentoGrid",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "4 VŨ KHÍ KHIẾN GIỚI TRẺ MÊ MẨN",
              "heading": "Nướng Thả Ga — Thịt Mềm Sốt Đậm — Lên Món Thần Tốc",
              "subtitle": "Cam kết lên khay thịt đầu tiên chỉ trong 3 phút sau khi gọi món trên iPad tại bàn.",
              "tiles": [
                {
                  "badge": "SỐT ƯỚP · 48 GIỜ",
                  "metric": "100% Lê Hàn Quốc & Táo đỏ xay tươi",
                  "title": "Thấm mềm tự nhiên không dùng chất làm mềm thịt",
                  "desc": "Giúp từng lát sườn bò nướng lên bóng bẩy, thơm ngọt dịu và không bị cháy khét.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "badge": "KHÔNG KHÓI · 99%",
                  "metric": "Hệ thống hút âm bàn công nghệ Hàn",
                  "title": "Ăn trưa văn phòng xong quay lại họp vẫn thơm tho",
                  "desc": "Toàn bộ khói và mùi dầu mỡ được hút thẳng xuống dưới mặt bàn ngay tức khắc.",
                  "image": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "LẨU KÉP · 24 GIỜ",
                  "metric": "Nước cốt xương ống & thảo mộc tự nhiên",
                  "title": "Vừa ăn nướng xèo xèo vừa xì xụp lẩu nóng hổi",
                  "desc": "Kết hợp hoàn hảo hai trải nghiệm Nướng + Lẩu trên cùng một bàn tiệc.",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "QUẦY LINE · 25+ MÓN",
                  "metric": "Panchan, Rau cuốn, Kem tươi & Chè lạnh",
                  "title": "Tự lấy thỏa thích không giới hạn số lần",
                  "desc": "Lá kê nhíp tươi xanh, kimchi giòn tan, bắp phô mai đút lò luôn sẵn sàng.",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
                }
              ],
              "backgroundColor": "#211A17",
              "textColor": "#FAF5F0",
              "accentColor": "#FB7185"
            },
            "childrenIds": []
          },
          "node_pricingbuffettiers_6": {
            "id": "node_pricingbuffettiers_6",
            "type": "PricingBuffetTiers",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Bảng Giá Buffet Nướng & Lẩu Cực Hời Tại {{business.name}}",
              "note": "Ưu đãi Đi 4 Tính 3 cho bàn đặt trước qua Web hoặc gọi {{business.phone}} · Sinh viên & Học sinh giảm thêm 10% khi xuất trình thẻ!",
              "plans": [
                {
                  "title": "Buffet Nướng Seoul Chuẩn Vị (40+ Món Thịt & Quầy Panchan)",
                  "price": "269.000đ",
                  "unit": "/ khách",
                  "desc": "Ba chỉ bò Mỹ, nạc vai heo sốt cay Gochujang, gà sốt phô mai, toàn bộ quầy Panchan 25 món, tokbokki, cơm trộn & kem tươi tráng miệng.",
                  "vip": false
                },
                {
                  "title": "Combo Thượng Hạng: Nướng Dẻ Sườn Bò + Hải Sản + Lẩu 2 Ngăn (65+ Món)",
                  "price": "389.000đ",
                  "unit": "/ khách (Best Seller)",
                  "desc": "Ăn không giới hạn Dẻ sườn bò Mỹ sốt lê, Thăn ngoại bò Úc, Bạch tuộc, Tôm sú, Hàu phô mai + Tặng miễn phí Nồi Lẩu 2 Ngăn Mala & Collagen tại bàn!",
                  "vip": true
                }
              ],
              "accentColor": "#E11D48",
              "backgroundColor": "#FFF8F3",
              "textColor": "#1C1917",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_mosaic5_7": {
            "id": "node_mosaic5_7",
            "type": "Mosaic5",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Bàn Tiệc Đầy Ắp Thịt & Tiếng Cụm Ly Rộn Ràng Tại {{business.name}}",
              "subheading": "Hình ảnh thực tế từ hàng trăm bữa tiệc liên hoan mỗi tối.",
              "images": [
                {
                  "url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80",
                  "caption": "Khay thịt bò Mỹ vân mỡ tươi hồng cắt dày"
                },
                {
                  "url": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
                  "caption": "Dẻ sườn nướng xém cạnh thơm lừng sốt lê Hàn"
                },
                {
                  "url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
                  "caption": "Soju Cocktail trái cây mát lạnh"
                },
                {
                  "url": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
                  "caption": "Không gian tụ tập rộng rãi ấm cúng"
                },
                {
                  "url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
                  "caption": "Quầy món nóng Hàn Quốc đa dạng"
                }
              ],
              "gap": 16,
              "borderRadius": 18,
              "rowHeight": 210,
              "backgroundColor": "#FFFFFF",
              "textColor": "#1C1917"
            },
            "childrenIds": []
          },
          "node_trustreviewsummary_8": {
            "id": "node_trustreviewsummary_8",
            "type": "TrustReviewSummary",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "CỘNG ĐỒNG FOODIE & VĂN PHÒNG BÌNH CHỌN",
              "heading": "Hơn 5.400+ Lượt Khen Ngợi 4.9★ Cho {{business.name}}",
              "overallScore": "4.9",
              "totalReviewsText": "5.420+ đánh giá xác thực trên Google Maps, TikTok Food & Riviu",
              "highlightBadge": "Top 1 Quán Nướng Lẩu Lên Đồ Nhanh & Không Ám Khói",
              "reviews": [
                {
                  "author": "Bạn Khánh Vy · GenZ Food Reviewer",
                  "platform": "Google Maps · 5.0★",
                  "dishOrdered": "Gói 389K Nướng + Lẩu 2 Ngăn",
                  "comment": "Dẻ sườn bò sốt lê ở đây đỉnh thật sự, nướng lên mềm ngọt cuốn lá kê nhíp ăn quài không ngấy. Mê nhất là ngồi 2 tiếng bước ra áo không hề có mùi khói!"
                },
                {
                  "author": "Anh Tuấn Kiệt · Team Leader IT",
                  "platform": "Facebook Review · 5.0★",
                  "dishOrdered": "Đặt bàn liên hoan Team 16 người",
                  "comment": "Áp mã Đi 4 Tính 3 tính ra mỗi anh em chưa tới 300k mà vừa ăn nướng vừa ăn lẩu no căng bụng. Các bạn nhân viên thay vỉ cực nhanh và nhiệt tình."
                },
                {
                  "author": "Chị Ngọc Diệp · Nhân viên Ngân hàng",
                  "platform": "Google Maps · 5.0★",
                  "dishOrdered": "Buffet Trưa Văn Phòng",
                  "comment": "Quầy panchan sạch sẽ, kimchi và bắp phô mai ngon xuất sắc. Buổi trưa ghé ăn cùng phòng rất tiện vì lên món nhanh và chỗ đỗ xe ngay cửa."
                }
              ],
              "backgroundColor": "#FFF8F3",
              "textColor": "#1C1917",
              "accentColor": "#E11D48",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_bookingmultibranchmap_9": {
            "id": "node_bookingmultibranchmap_9",
            "type": "BookingMultiBranchMap",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "eyebrow": "CHỌN CƠ SỞ GẦN NHẤT · ĐỖ XE MIỄN PHÍ",
              "heading": "Hệ thống chi nhánh {{business.name}} luôn sẵn sàng đón hội của bạn",
              "subtitle": "Cuối tuần quán thường kín bàn từ 18:30 — đặt giữ bàn trước 30 giây để không phải xếp hàng chờ!",
              "branches": [
                {
                  "name": "Cơ sở 01 · Trung Tâm Quận 1",
                  "badge": "Flagship & Hầm Vang",
                  "capacity": "Sức chứa 180 khách · 06 Phòng VIP riêng",
                  "specialty": "Bể hải sản sống trung tâm & Quầy nướng Binchotan",
                  "address": "{{business.address}}",
                  "phone": "{{business.phone}}",
                  "hours": "10:30 – 22:30 (Mở cửa cả tuần)",
                  "parking": "Bãi đỗ ô tô miễn phí 25 xe · Có Valet Parking",
                  "facadeImage": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Ho%20Chi%20Minh%20City&t=&z=14&ie=UTF8&iwloc=&output=embed"
                },
                {
                  "name": "Cơ sở 02 · Sân Vườn Thảo Điền",
                  "badge": "Vườn Ven Sông & Rooftop",
                  "capacity": "Sức chứa 220 khách · Sân vườn thoáng mát",
                  "specialty": "Sân khấu Acoustic tối Thứ 6 – CN & Tiệc sinh nhật ngoài trời",
                  "address": "28 Xuân Thủy, Thảo Điền, TP. Thủ Đức",
                  "phone": "{{business.phone}}",
                  "hours": "11:00 – 23:00 (Acoustic tối Thứ 6 – CN)",
                  "parking": "Bãi ô tô rộng trước sảnh · Bến du thuyền kế cận",
                  "facadeImage": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Thao%20Dien%20Ho%20Chi%20Minh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                },
                {
                  "name": "Cơ sở 03 · Khu Đô Thị Phú Mỹ Hưng",
                  "badge": "Sảnh Tiệc Gia Đình & VIP",
                  "capacity": "Sức chứa 160 khách · Có góc vui chơi trẻ em",
                  "specialty": "Phòng tiệc bàn tròn xoay 12–30 khách & Menu Gia đình",
                  "address": "105 Tôn Dật Tiên, Hồ Bán Nguyệt, Quận 7",
                  "phone": "{{business.phone}}",
                  "hours": "10:00 – 22:30 (Có khu vui chơi trẻ em)",
                  "parking": "Hầm đỗ ô tô trực tiếp · Thang máy riêng lên phòng VIP",
                  "facadeImage": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
                  "mapEmbedUrl": "https://maps.google.com/maps?q=Crescent%20Mall%20District%207&t=&z=14&ie=UTF8&iwloc=&output=embed"
                }
              ],
              "directionsLabel": "Mở chỉ đường Google Maps",
              "callCtaLabel": "Gọi lễ tân giữ bàn",
              "backgroundColor": "#FFFFFF",
              "textColor": "#1C1917",
              "accentColor": "#E11D48",
              "cardBgColor": "#FFF8F3"
            },
            "childrenIds": []
          },
          "node_newspromocarousel_10": {
            "id": "node_newspromocarousel_10",
            "type": "NewsPromoCarousel",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "KHO VOUCHER LẨU NƯỚNG CỰC CHÁY",
              "heading": "Lưu Ngay Mã Khuyến Mãi Đang Áp Dụng Tại {{business.name}}",
              "subtitle": "Bấm sao chép mã và đưa cho thu ngân hoặc điền vào form đặt bàn để giảm trực tiếp trên hóa đơn.",
              "highlightNote": "Áp dụng đồng thời tích điểm thành viên · Hỗ trợ giữ ưu đãi trước tới 14 ngày",
              "promos": [
                {
                  "discountBig": "ĐI 4 TÍNH 3",
                  "stubSub": "MIỄN PHÍ 1 SUẤT",
                  "title": "Đi 4 Tính Tiền 3 — Áp dụng cho cả Gói 269K & Gói Thượng Hạng 389K",
                  "condition": "Dành cho nhóm từ 4 người lớn đặt bàn trước tối thiểu 2 giờ qua Website hoặc Hotline. Lũy tiến Đi 8 Tính 6, Đi 12 Tính 9!",
                  "expiry": "Thứ 2 – Thứ 6 cả ngày · Còn 25 suất hôm nay",
                  "audience": "Nhóm từ 4 khách",
                  "locationTag": "Toàn hệ thống chi nhánh",
                  "code": "BBQDI4TINH3",
                  "image": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "TẶNG LẨU",
                  "stubSub": "TRỊ GIÁ 159K",
                  "title": "Miễn Phí Nồi Lẩu Uyên Ương 2 Ngăn Cho Nhóm Nướng Cuối Tuần",
                  "condition": "Nâng cấp trọn vẹn bữa tiệc với nồi lẩu Mala & Collagen miễn phí khi đặt bàn buổi tối Thứ 7 – Chủ Nhật.",
                  "expiry": "Thứ 7 & Chủ Nhật · Đặt bàn trước 17:00",
                  "audience": "Bàn từ 3 khách trở lên",
                  "locationTag": "Toàn hệ thống chi nhánh",
                  "code": "TANGNOILAU",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "TẶNG THÁP BIA",
                  "stubSub": "3 LÍT MÁT LẠNH",
                  "title": "Mừng Sinh Nhật Thành Viên Trong Tháng — Tặng Ngay Tháp Bia Tươi 3L",
                  "condition": "Chỉ cần 01 thành viên trong bàn có ngày sinh nhật trong tháng, tặng ngay 01 Tháp Bia Tươi 3L hoặc 04 chai nước trái cây Hàn Quốc.",
                  "expiry": "Áp dụng suốt tháng sinh nhật",
                  "audience": "Bàn sinh nhật từ 6 khách",
                  "locationTag": "Toàn hệ thống chi nhánh",
                  "code": "SINHNHAT3L",
                  "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn giữ mã ưu đãi",
              "ctaHref": "#booking",
              "backgroundColor": "#161210",
              "textColor": "#FAF5F0",
              "accentColor": "#FB7185"
            },
            "childrenIds": []
          },
          "node_footersplitmapcta_11": {
            "id": "node_footersplitmapcta_11",
            "type": "FooterSplitMapCta",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "brandBio": "Thiên đường Thịt Nướng Không Khói Hàn Quốc & Lẩu 2 Ngăn — Thịt ngon sốt đậm, giá hời cho mọi cuộc vui.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "10:30 – 23:30 (Đón khách xuyên trưa & đêm muộn cả tuần)",
              "amenitiesList": "Đỗ ô tô miễn phí | Xuất hóa đơn VAT điện tử | Phòng VIP cách âm | Wifi tốc độ cao | Ghế trẻ em",
              "paymentMethods": "Visa · Mastercard · JCB · Apple Pay · VietQR Chuyển khoản",
              "qrCardTitle": "Quét QR Nhận Mã Đi 4 Tính 3 Qua Zalo",
              "qrCardSub": "Nhận vé giảm giá tự động và tích điểm đổi suất Buffet miễn phí trên điện thoại.",
              "qrCodeText": "VOUCHER · ĐI 4 TÍNH 3",
              "qrCtaLabel": "Giữ bàn ngay 30s",
              "qrCtaHref": "#booking",
              "copyright": "© 2026 {{business.name}} Smokeless BBQ & Hotpot. Bảo lưu mọi quyền.",
              "backgroundColor": "#0E0B0A",
              "textColor": "#FAF5F0",
              "accentColor": "#E11D48"
            },
            "childrenIds": []
          },
          "node_menuizakaya_4": {
            "id": "node_menuizakaya_4",
            "type": "MenuIzakaya",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỊT NƯỚNG HÚT KHÓI ÂM BÀN · LẨU 2 NGĂN & BIA LẠNH",
              "heading": "Thực Đơn Nướng Xèo Xèo & Lẩu 2 Ngăn Bất Tận Tại {{business.name}}",
              "subheading": "Nhân viên thay vỉ mới mỗi 15 phút & hỗ trợ cắt nướng thịt ngay tại bàn — lọc nhanh nhóm món khoái khẩu bên dưới.",
              "allChipLabel": "Tất cả món",
              "plates": [
                {
                  "name": "Dẻ Sườn Bò Mỹ Rút Xương Sốt Lê Hàn Quốc 48h",
                  "category": "Thịt nướng",
                  "price": "Gọi thả ga",
                  "plaqueNote": "Best Seller · Hút khói âm bàn",
                  "desc": "Thịt sườn dày mọng thấm vị ngọt thanh của lê tươi xay nhuyễn, dầu mè rang và tỏi nướng.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Nạc Vai Heo Iberico & Ba Chỉ Cuộn Nấm Kim Châm",
                  "category": "Thịt nướng",
                  "price": "Gọi thả ga",
                  "plaqueNote": "Cuốn lá kê nhíp chuẩn Hàn",
                  "desc": "Nướng cháy cạnh cuốn lá Perilla, tỏi ớt xanh và tương đậu Ssamjang đậm đà.",
                  "image": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Nồi Lẩu Uyên Ương Mala Tứ Xuyên & Collagen",
                  "category": "Lẩu 2 ngăn",
                  "price": "Tặng gói VIP",
                  "plaqueNote": "Cay tê & Ngọt thanh xương hầm",
                  "desc": "Một ngăn cay nồng dậy mùi thảo quả, một ngăn trắng sữa ngọt thanh nhúng bò Mỹ & hải sản.",
                  "image": "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1000&q=85"
                },
                {
                  "name": "Khay Tôm Sú, Bạch Tuộc Baby & Viên Phô Mai Tan Chảy",
                  "category": "Lẩu 2 ngăn",
                  "price": "Gọi thả ga",
                  "plaqueNote": "Nhúng 15 giây tươi giòn",
                  "desc": "Hải sản tươi rói nhúng nước lẩu sôi sục chấm sốt bơ đậu phộng mè rang béo ngậy.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Miến Trộn Japchae, Gà Rán Sốt Mật Ong & Bánh Xèo",
                  "category": "Món nhắm & Bia",
                  "price": "Quầy Line Nóng",
                  "plaqueNote": "Ăn chơi bắt miệng",
                  "desc": "Lên món nóng hổi liên tục để nhâm nhi rộn ràng trong lúc chờ vỉ nướng rực hồng.",
                  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Soju Hoa Quả Đá Tuyết & Tháp Bia Tươi Lạnh 3 Lít",
                  "category": "Món nhắm & Bia",
                  "price": "Từ 69.000đ",
                  "plaqueNote": "Cụng ly tới bến",
                  "desc": "Combo giải nhiệt sảng khoái cho mọi cuộc vui liên hoan hội bạn thân & công ty.",
                  "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80"
                }
              ],
              "ctaLabel": "Giữ bàn Đi 4 Tính 3",
              "ctaHref": "#booking",
              "backgroundColor": "#161210",
              "textColor": "#FAF5F0",
              "accentColor": "#FF5A36",
              "cardBgColor": "#231C19"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_vegetarian_zen",
    "name": "Mẫu 08 · Ẩm Thực Chay Thực Dưỡng & Zen Garden",
    "description": "Không gian Zen xanh Matcha thanh tịnh cho ẩm thực Chay & trà đạo.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#15803D",
      "secondaryColor": "#0D1F16",
      "fontFamily": "Georgia",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#FAFBF7",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navclassic_1",
              "node_bannerzentea_2",
              "node_abouteditorialcards_3",
              "node_menuzentea_4",
              "node_highlightprocesssteps_5",
              "node_pricingsetmenu3_6",
              "node_gallerylightboxgrid_7",
              "node_trustsplitfaqguarantee_8",
              "node_bookingtableform_9",
              "node_newsevents3_10",
              "node_footernewsletter_11"
            ]
          },
          "node_navclassic_1": {
            "id": "node_navclassic_1",
            "type": "NavClassic",
            "parentId": "root",
            "props": {
              "logoUrl": "{{business.logo_url}}",
              "brandName": "{{business.name}}",
              "menuItems": [
                {
                  "label": "Triết lý An Yên",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn Chay",
                  "href": "#menu"
                },
                {
                  "label": "Thuần tự nhiên",
                  "href": "#highlights"
                },
                {
                  "label": "Mâm Chay & Tiệc",
                  "href": "#pricing"
                },
                {
                  "label": "Vườn Thiền",
                  "href": "#gallery"
                },
                {
                  "label": "Lịch Buffet Rằm",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn an yên: {{business.phone}}",
              "ctaHref": "#booking",
              "backgroundColor": "#FAFBF7",
              "textColor": "#14261C",
              "accentColor": "#15803D",
              "sticky": true
            },
            "childrenIds": []
          },
          "node_bannerzentea_2": {
            "id": "node_bannerzentea_2",
            "type": "BannerZenTea",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "VƯỜN THIỀN • CHAY THỰC DƯỠNG & TRÀ ĐẠO",
              "titleLine1": "An Yên Từng Vị,",
              "titleAccent": "Thuần Khiết Thảo Mộc",
              "titleLine3": "& Hương Trà Thiền.",
              "subtitle": "Ẩm thực chay thuần khiết từ nấm quý, hạt dinh dưỡng và nông sản hữu cơ sớm mai.",
              "primaryCtaLabel": "Đặt bàn an yên",
              "secondaryCtaLabel": "Xem thực đơn chay",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
              "teaBadgeTop": "100% Bếp Thuần Chay Tự Nhiên",
              "teaBadgeBottom": "Không Bột Ngọt • Tùy Chọn Không Ngũ Vị Tân",
              "pillar1": "Nấm Quý & Nông Sản Sạch",
              "pillar2": "Trà Shan Tuyết Cổ Thụ",
              "pillar3": "Phòng Trà & Vườn Sen",
              "backgroundColor": "#EFF5EF",
              "textColor": "#14261C",
              "accentColor": "#15803D",
              "menuPreview": [
                {
                  "name": "First-Flush Uji Gyokuro & Lotus Blossom Pairing",
                  "price": "$24",
                  "desc": "Cold-brewed shade-grown green tea served in handmade stoneware with white bean wagashi"
                },
                {
                  "name": "Steamed Bamboo Basket Botanical Tasting",
                  "price": "$38",
                  "desc": "Wild mountain mushrooms, ginkgo nut custard, heirloom roots, aged white miso broth"
                },
                {
                  "name": "Roasted Oolong & Wild Honey Panna Silk",
                  "price": "$16",
                  "desc": "High-mountain charcoal-roasted oolong infusion, oat cream silk, toasted buckwheat crisp"
                }
              ]
            },
            "childrenIds": []
          },
          "node_abouteditorialcards_3": {
            "id": "node_abouteditorialcards_3",
            "type": "AboutEditorialCards",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "ĂN CHAY LÀNH · SỐNG TỈNH THỨC",
              "heading": "Trở Về Với Hương Vị Nguyên Bản Của Đất Trời & Thảo Mộc",
              "intro": "Chúng tôi không dùng thực phẩm giả mặn công nghiệp hay hương liệu nhân tạo. Mỗi món ăn tại {{business.name}} tôn vinh sắc – hương – vị tự nhiên của nông sản sạch bốn mùa, nhẹ bụng và giàu dưỡng chất.",
              "heroImage": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80",
              "values": [
                {
                  "title": "100% Nông Sản Hữu Cơ & Nấm Quý Tươi",
                  "desc": "Liên kết trực tiếp cùng nông trại hữu cơ Đà Lạt, nấm mối đen, nấm tùng nhung, hạt sen Huế và gạo lứt huyết rồng."
                },
                {
                  "title": "Nói Không Với Giả Chay Công Nghiệp & Bột Ngọt",
                  "desc": "Vị ngọt thanh tao của nước dùng được ninh suốt 10 giờ từ mía lau, củ cải trắng, bắp ngọt, táo đỏ và tảo bẹ Kombu."
                },
                {
                  "title": "Không Gian Vườn Trúc, Hồ Sen & Hương Trầm Dịu",
                  "desc": "Tiếng nước chảy róc rách bên hiên gỗ cùng nhạc thiền nhẹ nhàng giúp bạn buông bỏ mọi bộn bề ngay khi bước qua cổng."
                }
              ],
              "ctaLabel": "Khám phá món chay theo mùa",
              "ctaHref": "#menu",
              "accentColor": "#15803D",
              "backgroundColor": "#FAFBF7",
              "textColor": "#14261C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_highlightprocesssteps_5": {
            "id": "node_highlightprocesssteps_5",
            "type": "HighlightProcessSteps",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "CHUẨN BẾP CHAY TINH KHIẾT",
              "heading": "Sự khác biệt của ẩm thực Chay Thực Dưỡng tại {{business.name}}",
              "subtitle": "Ăn chay không chỉ vì tâm linh mà còn để thanh lọc cơ thể mỗi ngày bằng nguồn nguyên liệu lành sạch thật sự.",
              "ourColumnTitle": "Bếp Chay Thực Dưỡng {{business.name}}",
              "otherColumnTitle": "Quán chay chế biến sẵn đại trà",
              "criteria": [
                {
                  "topic": "Nguồn đạm & Nguyên liệu chính",
                  "ourStandard": "100% Nấm tươi, đậu hũ xay thủ công, các loại hạt & rau củ hữu cơ VietGAP",
                  "commonPractice": "Phụ thuộc nhiều đồ giả chay đóng gói đông lạnh nhiều phụ gia bảo quản"
                },
                {
                  "topic": "Nước dùng & Vị ngọt nền",
                  "ourStandard": "Ninh 10 giờ từ mía lau, củ quả tươi & tảo bẹ Kombu — Không bột ngọt công nghiệp",
                  "commonPractice": "Dùng hạt nêm tổng hợp và bột ngọt liều cao gây khát nước sau ăn"
                },
                {
                  "topic": "Dầu ăn & Phương pháp chế biến",
                  "ourStandard": "Dầu ô-liu, dầu mè ép lạnh & dầu gạo lứt; ưu tiên hấp, tiềm, áp chảo ít dầu",
                  "commonPractice": "Nhiều món chiên ngập dầu tinh luyện làm mất tính thanh nhẹ của bữa chay"
                },
                {
                  "topic": "Tính tinh khiết của dụng cụ bếp",
                  "ourStandard": "Gian bếp thuần chay 100% riêng biệt tuyệt đối, có khu chế biến riêng Không Ngũ Vị Tân",
                  "commonPractice": "Không phân tách rõ chế độ Vegan thuần chay và khách kiêng hành tỏi"
                }
              ],
              "sealBadge": "BẢO CHỨNG THUẦN CHAY TỰ NHIÊN",
              "sealTitle": "Đậu hũ & Sữa hạt làm tươi tại bếp lúc 06:00 sáng mỗi ngày",
              "sealText": "Chúng tôi tự ngâm ủ đậu nành hữu cơ và ép sữa hạt mỗi sáng, tuyệt đối không lưu qua ngày để giữ trọn enzyme tự nhiên.",
              "sealMetric": "Phù hợp cho Phật tử, người ăn thực dưỡng Macrobiotic & người lớn tuổi",
              "ctaLabel": "Đặt bàn thưởng thức bữa chay lành",
              "ctaHref": "#booking",
              "backgroundColor": "#FAFBF7",
              "textColor": "#14261C",
              "accentColor": "#15803D",
              "featuredCardBgColor": "#0D2618"
            },
            "childrenIds": []
          },
          "node_pricingsetmenu3_6": {
            "id": "node_pricingsetmenu3_6",
            "type": "PricingSetMenu3",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Thực Đơn Mâm Chay Sum Vầy & Tiệc Chay Thanh Tịnh Tại {{business.name}}",
              "subheading": "Lý tưởng cho bữa trưa tịnh tâm, họp mặt gia đình ngày Rằm – Mùng 1, tiệc Vu Lan hoặc lễ Hằng Thuận.",
              "tiers": [
                {
                  "name": "Set Trưa An Lạc Cá Nhân",
                  "price": "235.000đ",
                  "unit": "/ khách",
                  "items": "Súp bí đỏ sữa hạt óc chó | Cơm gạo lứt lá sen + Đậu hũ non sốt nấm + Rau mùa luộc chấm kho quẹt chay | Trà hoa cúc mật ong rừng",
                  "featured": false
                },
                {
                  "name": "Mâm Chay Gia Đình Sum Vầy",
                  "price": "1.190.000đ",
                  "unit": "/ bàn 4–5 khách",
                  "items": "Gỏi bưởi hồng hạt điều & Chả giò sen nấm | Đậu hũ Truffle & Nấm mối nướng giấy bạc | Lẩu nấm Tùng Nhung Đông Trùng | Ấm trà Ô Long & Chè dưỡng nhan",
                  "featured": true
                },
                {
                  "name": "Yến Tiệc Chay Liên Hoa VIP",
                  "price": "450.000đ",
                  "unit": "/ khách (Đoàn từ 10 khách)",
                  "items": "Thực đơn 7 món chay nghệ thuật cao cấp | Súp tuyết nhĩ hạt sen & Nấm Matsutake | Miễn phí Phòng trà riêng yên tĩnh & Hoa sen tươi bài trí bàn tiệc",
                  "featured": false
                }
              ],
              "accentColor": "#15803D",
              "backgroundColor": "#F0F7F1",
              "textColor": "#14261C",
              "cardBgColor": "#FFFFFF",
              "featuredCardBgColor": "#0D2618"
            },
            "childrenIds": []
          },
          "node_gallerylightboxgrid_7": {
            "id": "node_gallerylightboxgrid_7",
            "type": "GalleryLightboxGrid",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "eyebrow": "KHÔNG GIAN VƯỜN THIỀN & TRÀ ĐẠO",
              "heading": "Từng góc xanh tịnh tâm tại {{business.name}}",
              "subtitle": "Chạm vào ảnh để cảm nhận vẻ đẹp mộc mạc của gỗ mộc, gốm thô, hồ hoa súng và những món chay thanh nhã.",
              "photos": [
                {
                  "title": "Hiên gỗ nhìn ra vườn trúc xanh và hồ cá Koi tĩnh lặng",
                  "category": "Vườn thiền",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Mâm món chay thực dưỡng trình bày từ nông sản tươi theo mùa",
                  "category": "Món chay lành",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Góc thưởng trà đạo Shan Tuyết cổ thụ sau bữa ăn",
                  "category": "Phòng trà riêng",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Rau củ hữu cơ thu hoạch tươi mới mỗi bình minh",
                  "category": "Món chay lành",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Súp nấm quý hầm thảo mộc ấm nóng thanh tao",
                  "category": "Món chay lành",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Bàn tiệc chay gia đình bài trí hoa sen trắng trang nhã",
                  "category": "Phòng trà riêng",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
                }
              ],
              "backgroundColor": "#FAFBF7",
              "textColor": "#14261C",
              "accentColor": "#15803D"
            },
            "childrenIds": []
          },
          "node_trustsplitfaqguarantee_8": {
            "id": "node_trustsplitfaqguarantee_8",
            "type": "TrustSplitFaqGuarantee",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "SỰ AN TÂM TRỌN VẸN CHO NGƯỜI ĂN CHAY",
              "heading": "Cam kết phụng sự bằng sự chân thật & tâm từ tại {{business.name}}",
              "certCode": "100% BẾP THUẦN CHAY · CHỨNG NHẬN NÔNG SẢN VIETGAP & ORGANIC",
              "certTitle": "Minh bạch thành phần dị ứng, chế độ Vegan thuần thực vật & Không Ngũ Vị Tân",
              "certDesc": "Quý Phật tử ăn chay trường kiêng hành tỏi (ngũ vị tân) hoặc khách hàng ăn kiêng đường tinh luyện, không Gluten đều được bếp trưởng chuẩn bị nồi và gia vị riêng.",
              "managerHotlineLabel": "Tư vấn đặt tiệc Chay & Lễ Hằng Thuận",
              "managerHotline": "{{business.phone}}",
              "partnersRibbon": "Nông trại hữu cơ Đà Lạt | Nấm sạch công nghệ Nhật | Trà Shan Tuyết Hà Giang | Gạo lứt hữu cơ Quế Lâm",
              "pledges": [
                {
                  "code": "TÂM NGUYỆN 01",
                  "title": "Không gian bếp thuần chay 100%",
                  "desc": "Toàn bộ nồi chảo, bát đĩa và khu sơ chế chưa từng tiếp xúc nguyên liệu động vật."
                },
                {
                  "code": "TÂM NGUYỆN 02",
                  "title": "Tùy chỉnh món Không Ngũ Vị Tân chu đáo",
                  "desc": "Phục vụ các món không hành, tỏi, hẹ, kiệu, nén cho quý Sư thầy và Phật tử chay trường."
                },
                {
                  "code": "TÂM NGUYỆN 03",
                  "title": "Giữ giá bình ổn vào ngày Rằm & Mùng 1",
                  "desc": "Tuyệt đối không tăng giá hay thu phụ phí vào các ngày lễ Phật đản, Vu Lan, Rằm lớn."
                },
                {
                  "code": "TÂM NGUYỆN 04",
                  "title": "Trích quỹ thiện nguyện bữa cơm yêu thương",
                  "desc": "Mỗi hóa đơn tại nhà hàng đóng góp 5.000đ vào hoạt động nấu cơm chay thiện nguyện hàng tháng."
                }
              ],
              "backgroundColor": "#F0F7F1",
              "textColor": "#14261C",
              "accentColor": "#15803D",
              "featuredCardBgColor": "#0D2618"
            },
            "childrenIds": []
          },
          "node_bookingtableform_9": {
            "id": "node_bookingtableform_9",
            "type": "BookingTableForm",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Đặt Bàn Tịnh Tâm Trước Ngày Rằm & Cuối Tuần Tại {{business.name}}",
              "subheading": "Vào ngày Mùng 1 và Rằm âm lịch lượng khách rất đông, quý khách nên đặt bàn trước qua form hoặc gọi {{business.phone}} để chúng tôi giữ góc vườn yên tĩnh nhất.",
              "submitLabel": "Xác Nhận Đặt Bàn Chay",
              "accentColor": "#15803D",
              "backgroundColor": "#FAFBF7",
              "textColor": "#14261C"
            },
            "childrenIds": []
          },
          "node_newsevents3_10": {
            "id": "node_newsevents3_10",
            "type": "NewsEvents3",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "SỰ KIỆN VƯỜN THIỀN & ĐÊM RẰM",
              "heading": "Lịch Buffet Chay Hàng Tháng & Thưởng Trà Tại {{business.name}}",
              "subheading": "Những buổi tối thưởng trà, nghe đàn bầu – thiền chuông và đại tiệc Buffet Chay 55 món vào Mùng 1 & Rằm.",
              "posts": [
                {
                  "category": "Buffet Chay Đêm Rằm",
                  "date": "Mùng 1 & Ngày 14–15 Âm lịch hàng tháng",
                  "venue": "Toàn bộ Sảnh Vườn Trúc & Hiên Sen",
                  "title": "Đại Tiệc Buffet Chay Thanh Tịnh 55 Món Quê Hương & Nấm Quý",
                  "excerpt": "Thưởng thức hơn 55 món cuốn, gỏi, bánh dân gian ba miền, súp nấm thực dưỡng và chè thanh mát trong ánh đèn hoa đăng.",
                  "perk": "Vé trọn gói chỉ 269.000đ/khách · Giảm 15% khi đặt giữ chỗ trước 2 ngày",
                  "details": "Bao gồm nước sâm thảo mộc, trà lá dứa không giới hạn và nghi thức thả hoa đăng cầu bình an bên hồ sen lúc 20:00.",
                  "img": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Trà Đạo & Thiền Chuông",
                  "date": "Sáng Chủ Nhật · 09:00 – 11:00",
                  "venue": "Phòng Trà Gỗ Tùng",
                  "title": "Buổi Sáng Tỉnh Thức: Thưởng Trà Shan Tuyết Cổ Thụ & Thiền Chuông Xoay",
                  "excerpt": "Dành 2 giờ cuối tuần lắng nghe âm thanh chữa lành của chuông xoay Himalaya và nhâm nhi bánh đậu xanh thủ công.",
                  "perk": "Miễn phí tham dự cho thực khách đặt Set Trưa An Lạc Chủ Nhật",
                  "details": "Giới hạn 16 chỗ ngồi chiếu cói mỗi tuần để đảm bảo sự tĩnh lặng tuyệt đối.",
                  "img": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Tiệc Chay Gia Đình",
                  "date": "Nhận đặt tiệc mọi ngày trong tuần",
                  "venue": "Phòng Riêng Liên Hoa (10–50 khách)",
                  "title": "Tổ Chức Tiệc Báo Hiếu Cha Mẹ, Lễ Hằng Thuận & Sinh Nhật Thuần Chay",
                  "excerpt": "Không gian trang nhã ngập tràn hoa sen tươi, thực đơn chay cao cấp ấm cúng sum vầy nhiều thế hệ.",
                  "perk": "Tặng bàn trà đón khách & trang trí hoa sen tươi miễn phí cho đoàn từ 15 khách",
                  "details": "Hỗ trợ thiết kế thực đơn riêng và gói mang mâm cỗ chay nóng hổi tận nhà.",
                  "img": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đăng ký giữ chỗ",
              "ctaHref": "#booking",
              "accentColor": "#15803D",
              "backgroundColor": "#F0F7F1",
              "textColor": "#14261C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footernewsletter_11": {
            "id": "node_footernewsletter_11",
            "type": "FooterNewsletter",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "tagline": "Ẩm thực Chay Thực Dưỡng & Trà Đạo — Gieo mầm sức khỏe và sự bình an trong từng bữa ăn.",
              "newsletterTitle": "Nhận Lịch Nhắc Ngày Rằm – Mùng 1 & Thực Đơn Chay Theo Mùa",
              "newsletterDesc": "Đăng ký email để nhận thông báo mở đặt chỗ Buffet Chay ngày Rằm sớm nhất và quà tặng trà thảo mộc từ {{business.name}}.",
              "buttonLabel": "Đăng Ký Nhận Lịch",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "facebookUrl": "https://facebook.com",
              "instagramUrl": "https://instagram.com",
              "copyright": "© 2026 {{business.name}} Mindful Vegetarian & Tea Garden. Bảo lưu mọi quyền.",
              "accentColor": "#4ADE80",
              "backgroundColor": "#0D1F16",
              "textColor": "#E2EFE7"
            },
            "childrenIds": []
          },
          "node_menuzentea_4": {
            "id": "node_menuzentea_4",
            "type": "MenuZenTea",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỰC ĐƠN CHAY SÁNG TẠO & THỰC DƯỠNG CÂN BẰNG",
              "heading": "Món Chay Thanh Tao Nuôi Dưỡng Sức Khỏe Tại {{business.name}}",
              "subheading": "Đánh dấu rõ lượng calo nhẹ nhàng, 100% Thuần Chay không phụ gia công nghiệp và tùy chọn Không Ngũ Vị Tân.",
              "allTabLabel": "Trọn vị an yên",
              "dishes": [
                {
                  "name": "Lẩu Nấm Quý Tùng Nhung & Đông Trùng Hạ Thảo",
                  "category": "Canh & Lẩu Thảo Mộc",
                  "nutrition": "290 kcal · Thanh bổ khí huyết",
                  "price": "385.000đ",
                  "featured": true,
                  "desc": "Nước dùng kỷ tử táo đỏ thanh ngọt nhúng 8 loại nấm tươi quý hiếm, tàu hũ ky tươi và rau mầm Đà Lạt.",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Gỏi Bưởi Hồng Cuốn Lá Sen Non & Hạt Điều Rang Củi",
                  "category": "Mâm Thực Dưỡng",
                  "nutrition": "185 kcal · 100% Vegan",
                  "price": "165.000đ",
                  "featured": false,
                  "desc": "Tép bưởi Da Xanh mọng nước trộn nấm tuyết giòn, hạt điều Bình Phước và sốt chanh dây mật hoa dừa.",
                  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Cơm Hạt Sen Tươi & Gạo Lứt Tím Hấp Lá Sen",
                  "category": "Mâm Thực Dưỡng",
                  "nutrition": "320 kcal · Thực dưỡng",
                  "price": "175.000đ",
                  "featured": true,
                  "desc": "Hạt sen bở tơi quyện nấm đông cô Nhật, hạt bạch quả, đậu Hà Lan gói trong lá sen thơm ngát.",
                  "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Đậu Hũ Non Thủ Công Áp Chảo Sốt Nấm Truffle Đen",
                  "category": "Mâm Thực Dưỡng",
                  "nutrition": "240 kcal · Đạm thực vật",
                  "price": "210.000đ",
                  "featured": false,
                  "desc": "Đậu hũ xay mới mỗi sáng từ đậu nành hữu cơ, mềm mịn phủ sốt nấm rừng thơm nồng.",
                  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Ấm Trà Shan Tuyết Cổ Thụ & Bánh Đậu Xanh Hạt Chia",
                  "category": "Trà Đạo & Dưỡng Nhan",
                  "nutrition": "95 kcal · Tịnh tâm",
                  "price": "155.000đ",
                  "featured": true,
                  "desc": "Búp trà sương mù núi cao pha ấm đất tử sa hậu ngọt sâu, dùng kèm bánh ít đường thanh nhã.",
                  "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=85"
                },
                {
                  "name": "Chè Dưỡng Nhan Tuyết Yến, Nhựa Đào & Long Nhãn",
                  "category": "Trà Đạo & Dưỡng Nhan",
                  "nutrition": "140 kcal · Dịu mát cơ thể",
                  "price": "95.000đ",
                  "featured": false,
                  "desc": "Nấu bằng đường phèn mật mía thanh dịu, bồi bổ làn da và giấc ngủ an lành.",
                  "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn an yên thưởng chay",
              "ctaHref": "#booking",
              "backgroundColor": "#F3F7F2",
              "textColor": "#14261C",
              "accentColor": "#2E6F46",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_garden_brunch",
    "name": "Mẫu 09 · Garden Bistro, Brunch Lò Củi & Sunset",
    "description": "Khu vườn Địa Trung Hải ngập nắng cho Brunch, Pizza củi & Cocktail.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#C2410C",
      "secondaryColor": "#1F1815",
      "fontFamily": "Inter",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#FDFBF7",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navglassminimal_1",
              "node_bannerartisanbakery_2",
              "node_aboutfullbleedstory_3",
              "node_menuartisanbakery_4",
              "node_highlightfeatures3_5",
              "node_pricingcombocomparison_6",
              "node_mediastoryreel_7",
              "node_trusttestimonials_8",
              "node_bookingsplitmap_9",
              "node_newsfeaturedsplit_10",
              "node_footermulticolumn_11"
            ]
          },
          "node_navglassminimal_1": {
            "id": "node_navglassminimal_1",
            "type": "NavGlassMinimal",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "logoUrl": "{{business.logo_url}}",
              "drawerTriggerLabel": "Menu Brunch & Sunset",
              "statusBadge": "Brunch 08:00–16:00 · Sunset Tapas & Jazz 16:30–23:00",
              "hotline": "{{business.phone}}",
              "address": "{{business.address}}",
              "featuredDishTag": "Ra lò củi nóng hổi 450°C",
              "featuredDishName": "Pizza Burrata Tươi, Đùi Heo Muối Parma & Lá Rocket",
              "featuredDishPrice": "325.000đ",
              "featuredDishImage": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
              "menuItems": [
                {
                  "label": "Câu chuyện thương hiệu",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn đặc sản",
                  "href": "#menu"
                },
                {
                  "label": "Điểm nhấn ẩm thực",
                  "href": "#highlights"
                },
                {
                  "label": "Bảng giá & Set tiệc",
                  "href": "#pricing"
                },
                {
                  "label": "Không gian & Hầm vang",
                  "href": "#gallery"
                },
                {
                  "label": "Đánh giá thực khách",
                  "href": "#reviews"
                }
              ],
              "ctaLabel": "Giữ bàn sân vườn",
              "ctaHref": "#booking",
              "backgroundColor": "#FDFBF7",
              "textColor": "#29201B",
              "accentColor": "#C2410C"
            },
            "childrenIds": []
          },
          "node_bannerartisanbakery_2": {
            "id": "node_bannerartisanbakery_2",
            "type": "BannerArtisanBakery",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "GARDEN BISTRO • BÁNH LÒ CỦI & BRUNCH",
              "titleLine1": "Nắng Sớm Vườn Xanh,",
              "titleAccent": "Brunch Lò Củi Sồi",
              "titleLine3": "& Cà Phê Thủ Công.",
              "subtitle": "Bánh Sourdough ủ 72 giờ, Pizza lò củi Napoli và cà phê rang mộc giữa vườn nắng.",
              "primaryCtaLabel": "Xem menu Brunch",
              "secondaryCtaLabel": "Giữ bàn sân vườn",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "leftImage": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
              "leftCaption": "07:30 AM • Mẻ Sourdough & Pizza Lò Củi 450°C",
              "featureImage": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
              "rightCaption": "Specialty Pour-Over & Sunset Acoustic Garden",
              "marqueeItemsText": "✦ BỘT CHUA SOURDOUGH Ủ 72 GIỜ | ✦ LÒ GẠCH CỦI SỒI NAPOLI 450°C | ✦ BƠ PHÁP NORMANDY AOP | ✦ SPECIALTY ARABICA RANG MỘC | ✦ SUNSET SANGRIA & ACOUSTIC JAZZ",
              "backgroundColor": "#FDF8F0",
              "textColor": "#29201B",
              "accentColor": "#C2410C",
              "menuPreview": [
                {
                  "name": "27-Layer AOP Cultured Butter Croissant",
                  "price": "$7.50",
                  "desc": "Laminated with Normandy Charentes-Poitou butter, baked fresh every two hours from 06:30 AM"
                },
                {
                  "name": "72h Country Levain & Whipped Ricotta Tartine",
                  "price": "$18.50",
                  "desc": "Stone-milled heirloom wheat sourdough, roasted figs, wildflower honeycomb, pistachio dukkah"
                },
                {
                  "name": "Single-Origin Ethiopian Yirgacheffe Pour-Over",
                  "price": "$8.00",
                  "desc": "Light-roasted floral bergamot & white peach notes, hand-brewed to order at 93°C"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutfullbleedstory_3": {
            "id": "node_aboutfullbleedstory_3",
            "type": "AboutFullBleedStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "KHU VƯỜN CỦA NHỮNG CUỘC GẶP GỠ THƯ THÁI",
              "heading": "Sống Chậm Lại Một Nhịp Giữa Hương Bánh Nướng Củi & Làn Gió Xanh",
              "quote": "Chúng tôi tạo nên {{business.name}} như một ngôi nhà vườn ven biển Địa Trung Hải — nơi bạn có thể ngồi hàng giờ bên bữa sáng muộn Chủ Nhật, hay nâng ly vang tự nhiên cùng người thương dưới bầu trời đầy sao.",
              "founderName": "Elena Thảo & Chef Marco",
              "founderRole": "Sáng lập & Bếp trưởng Lò củi Artesanal",
              "backgroundImage": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=80",
              "primaryCtaLabel": "Khám phá thực đơn cả ngày",
              "primaryCtaHref": "#menu",
              "secondaryCtaLabel": "Tư vấn tiệc cưới sân vườn nhỏ",
              "secondaryCtaHref": "#pricing",
              "stats": [
                {
                  "value": "450°C",
                  "label": "Lò Gạch Củi Sồi Napoli"
                },
                {
                  "value": "72 Giờ",
                  "label": "Ủ Bột Chua Sourdough Tự Nhiên"
                },
                {
                  "value": "180 Chỗ",
                  "label": "Khu Vườn Xanh & Nhà Kính"
                }
              ],
              "accentColor": "#EA580C",
              "backgroundColor": "#221A16",
              "textColor": "#FDFBF7"
            },
            "childrenIds": []
          },
          "node_highlightfeatures3_5": {
            "id": "node_highlightfeatures3_5",
            "type": "HighlightFeatures3",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "heading": "Điều Khiến Thực Khách Yêu Mê Mẩn Khu Vườn {{business.name}}",
              "cards": [
                {
                  "title": "Lò Nướng Củi Sồi Thủ Công Giữa Vườn",
                  "desc": "Nhiệt độ vòm gạch 450°C nướng chín chiếc Pizza trong đúng 90 giây với lớp viền Leopard-spotted giòn rụm thơm hương khói gỗ sồi."
                },
                {
                  "title": "Nhà Kính Máy Lạnh & Sân Vườn Ngoài Trời",
                  "desc": "Dù trời nắng trưa hay chiều gió mát, bạn đều có góc ngồi ngập ánh sáng tự nhiên bên hàng cây ô-liu và hồ nước."
                },
                {
                  "title": "Địa Điểm Lý Tưởng Tiệc Cưới Nhỏ & Cầu Hôn",
                  "desc": "Không gian lãng mạn dưới hàng ngàn bóng đèn dây vàng ấm, thiết kế riêng kịch bản Bridal Shower, Sinh nhật & Intimate Wedding."
                }
              ],
              "accentColor": "#C2410C",
              "backgroundColor": "#FAF1E8",
              "textColor": "#29201B",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_pricingcombocomparison_6": {
            "id": "node_pricingcombocomparison_6",
            "type": "PricingComboComparison",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "eyebrow": "TÍNH CHI PHÍ TIỆC SÂN VƯỜN · SINH NHẬT · INTIMATE WEDDING",
              "heading": "Dự toán ngân sách bao trọn góc vườn hoặc nhà kính cho buổi tiệc thân mật",
              "subtitle": "Chọn số khách mời (10 – 80 khách) để xem chi phí trọn gói đồ ăn, đồ uống và trang trí hoa tươi phong cách Rustic Địa Trung Hải.",
              "tier1Name": "Brunch & Tea Party",
              "tier1PricePerGuest": 390000,
              "tier2Name": "Sunset Tapas & Wood-Fired",
              "tier2PricePerGuest": 590000,
              "tier3Name": "Intimate Garden Gala",
              "tier3PricePerGuest": 890000,
              "bonusThresholdNote": "Đoàn từ 15 khách: Tặng bảng Welcome gỗ thiết kế riêng, nến bàn tiệc dài & ưu đãi 15% gói Acoustic Band.",
              "rows": [
                {
                  "feature": "Khai vị & Bánh nướng lò củi",
                  "tier1": "Salad vườn hữu cơ & Focaccia nướng nóng",
                  "tier2": "Khay Tapas Địa Trung Hải & 3 vị Pizza Lò Củi",
                  "tier3": "Quầy Canapé đón khách & Burrata Parma Ham"
                },
                {
                  "feature": "Món chính phục vụ tại bàn",
                  "tier1": "Tùy chọn 1 món Brunch + Pasta thủ công",
                  "tier2": "Cá hồi nướng chanh vàng & Sườn nướng thảo mộc",
                  "tier3": "Thăn bò Úc nướng củi sồi & Bạch tuộc Địa Trung Hải"
                },
                {
                  "feature": "Tráng miệng & Bánh tiệc",
                  "tier1": "Bánh Tiramisu & Trái cây tươi theo mùa",
                  "tier2": "Bánh Tiramisu + Panna Cotta chanh dây",
                  "tier3": "Tặng Bánh Kem Rustic 2 Tầng & Quầy Dessert Bar"
                },
                {
                  "feature": "Không gian & Trang trí bàn dài",
                  "tier1": "Khu Nhà kính sáng nắng + Hoa tươi nhỏ trên bàn",
                  "tier2": "Khu Vườn Đèn Dây riêng + Bàn dài Rustic lá Olive",
                  "tier3": "Bao trọn Sân Vườn + Cổng hoa tươi & Hệ thống âm thanh"
                },
                {
                  "feature": "Đồ uống đi kèm",
                  "tier1": "Specialty Coffee, Trà trái cây & Nước ép tươi",
                  "tier2": "Tặng 01 ly Sangria / Cocktail hoàng hôn mỗi khách",
                  "tier3": "Free-flow Sangria, Vang Ý & Craft Beer trong 2 giờ"
                }
              ],
              "ctaLabel": "Nhận kịch bản tiệc sân vườn",
              "ctaHref": "#booking",
              "backgroundColor": "#FDFBF7",
              "textColor": "#29201B",
              "accentColor": "#C2410C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_mediastoryreel_7": {
            "id": "node_mediastoryreel_7",
            "type": "MediaStoryReel",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "eyebrow": "BỐN KHUNG GIỜ TRONG KHU VƯỜN {{business.name}}",
              "heading": "Từ nắng sớm cà phê Brunch đến đêm nhạc Acoustic lung linh ánh đèn",
              "subtitle": "Mỗi thời điểm trong ngày tại khu vườn lại mang một sắc thái quyến rũ hoàn toàn khác biệt.",
              "chapters": [
                {
                  "episode": "Khung 01 · 08:30 AM",
                  "duration": "01:20",
                  "title": "Nắng sớm xuyên qua tán lá & mẻ bánh Sourdough vừa ra lò",
                  "story": "Hương cà phê Arabica rang mộc quyện cùng mùi bơ Pháp nướng giòn mở đầu một buổi sáng thư thái trên hiên vườn.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Khung 02 · 12:15 PM",
                  "duration": "01:50",
                  "title": "Ngọn lửa củi sồi 450°C và chiếc Pizza Burrata phồng giòn trong 90 giây",
                  "story": "Chiêm ngưỡng nghệ nhân xoay bột điệu nghệ và đưa bánh vào vòm lò gạch nóng rực ngay trước khu bàn sân vườn.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Khung 03 · 05:15 PM",
                  "duration": "01:35",
                  "title": "Golden Hour — Khi hoàng hôn nhuộm cam khu vườn & tiếng chạm ly Sangria",
                  "story": "Khung giờ đẹp nhất để chụp ảnh dưới nắng chiều vàng óng và tận hưởng ưu đãi Mua 1 Tặng 1 Cocktail thảo mộc.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1300&q=80"
                },
                {
                  "episode": "Khung 04 · 08:00 PM",
                  "duration": "02:15",
                  "title": "Hàng ngàn ánh đèn dây thắp sáng & giai điệu Indie Acoustic mộc mạc",
                  "story": "Không gian biến thành ốc đảo hẹn hò lãng mạn bậc nhất thành phố cho những lời tỏ tình và tiệc kỷ niệm ấm áp.",
                  "videoUrl": "",
                  "posterImage": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1300&q=80"
                }
              ],
              "backgroundColor": "#221A16",
              "textColor": "#FDFBF7",
              "accentColor": "#FB923C"
            },
            "childrenIds": []
          },
          "node_trusttestimonials_8": {
            "id": "node_trusttestimonials_8",
            "type": "TrustTestimonials",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "heading": "Những Khoảnh Khắc Đáng Nhớ Của Thực Khách Tại Khu Vườn {{business.name}}",
              "reviews": [
                {
                  "name": "Chị Bảo Ngọc & Anh Minh Khôi — Intimate Wedding 45 khách",
                  "text": "Tụi mình đã tổ chức tiệc báo hỷ tối Chủ Nhật dưới giàn đèn dây sân vườn của quán. Đẹp như một bộ phim Ý, đồ ăn nóng hổi ai cũng khen Pizza Burrata ngon xuất sắc!"
                },
                {
                  "name": "Chị Claire Nguyễn — Art Director",
                  "text": "Quán Brunch ruột của mình mỗi sáng cuối tuần! Ngồi trong nhà kính ngập nắng cây xanh, gọi đĩa Eggs Benedict với ly Cold Brew cam quế là nạp đầy cảm hứng."
                },
                {
                  "name": "Anh Gia Huy — Khách đặt bàn cầu hôn",
                  "text": "Cảm ơn team {{business.name}} đã bí mật hỗ trợ mình chuẩn bị bàn góc vườn riêng, hoa tươi và nhờ ban nhạc Acoustic hát đúng bài kỷ niệm của hai đứa."
                }
              ],
              "accentColor": "#C2410C",
              "backgroundColor": "#FAF1E8",
              "textColor": "#29201B",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_bookingsplitmap_9": {
            "id": "node_bookingsplitmap_9",
            "type": "BookingSplitMap",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Ghé Thăm Ốc Đảo Khu Vườn {{business.name}}",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "weekdayHours": "Thứ 2 – Thứ 6: 08:00 – 22:30 (Brunch · Lunch · Sunset Dinner)",
              "weekendHours": "Thứ 7 – Chủ Nhật: 07:30 – 23:30 (Live Acoustic 19:30 – 21:45)",
              "mapEmbedUrl": "https://maps.google.com/maps?q=128%20Nguy%E1%BB%85n%20Hu%E1%BB%87%2C%20Qu%E1%BA%ADn%201%2C%20TP.HCM&t=&z=16&ie=UTF8&iwloc=&output=embed",
              "accentColor": "#C2410C",
              "backgroundColor": "#FDFBF7",
              "textColor": "#29201B"
            },
            "childrenIds": []
          },
          "node_newsfeaturedsplit_10": {
            "id": "node_newsfeaturedsplit_10",
            "type": "NewsFeaturedSplit",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "NHỊP SỐNG KHU VƯỜN & SỰ KIỆN CUỐI TUẦN",
              "heading": "Lịch Nhạc Acoustic, Sunset Hour & Workshop Tại {{business.name}}",
              "subheading": "Theo dõi các hoạt động cuối tuần đầy cảm hứng dành cho cặp đôi, hội bạn và gia đình nhỏ.",
              "featuredBadge": "Tối Thứ Bảy & Chủ Nhật Tuần Này",
              "featuredDate": "19:30 – 21:45 · Không phụ thu vé nhạc",
              "featuredVenue": "Sân Vườn Cây Ô-liu Ngoài Trời",
              "featuredQuota": "Bàn sân vườn thường kín sớm — Hãy giữ chỗ trước",
              "featuredTitle": "Đêm Nhạc Indie & Bossa Nova Dưới Ánh Đèn Vườn Cùng Sangria Tươi",
              "featuredExcerpt": "Thả mình trong làn gió mát buổi tối, thưởng thức Pizza vừa ra khỏi lò củi thơm lừng và nhận ưu đãi Mua 2 Tặng 1 toàn bộ danh mục Sangria & Craft Cocktail cho bàn đặt trước.",
              "featuredHighlights": "Không thu phụ phí âm nhạc Live Band | Miễn phí mang thú cưng nhỏ (Pet-friendly khu vườn ngoài trời) | Tặng bánh Tiramisu cho bàn kỷ niệm đặt trước qua {{business.phone}}",
              "featuredImage": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80",
              "ctaLabel": "Giữ Bàn Đêm Acoustic",
              "ctaHref": "#booking",
              "sidePosts": [
                {
                  "tag": "Thực Đơn Mới",
                  "date": "18 Tháng 12 · Phục vụ cả tuần",
                  "title": "Ra Mắt Bộ Sưu Tập Món Nướng Thảo Mộc Mùa Lễ Hội",
                  "desc": "Thưởng thức hương vị ấm áp từ sườn cừu Úc nướng hương thảo, tôm hùm đút lò và sốt vang đỏ nấu chậm 24 giờ.",
                  "thumb": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80"
                },
                {
                  "tag": "Ưu Đãi Đặt Trước",
                  "date": "22 Tháng 12 · Thứ 2 – Thứ 5",
                  "title": "Tặng Rượu Vang Khai Vị Cho Bàn Đặt Trước Từ 4 Khách",
                  "desc": "Áp dụng cho khung giờ bữa tối từ Thứ Hai đến Thứ Năm hàng tuần khi đặt bàn trực tuyến hoặc gọi {{business.phone}}.",
                  "thumb": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80"
                },
                {
                  "tag": "Góc Bếp Trưởng",
                  "date": "28 Tháng 12 · Tủ ủ Dry-Aged",
                  "title": "Nghệ Thuật Ủ Khô 28 Ngày Tạo Nên Miếng Steak Mềm Mọng",
                  "desc": "Khám phá quy trình kiểm soát nhiệt độ 2°C và đá muối Himalaya tại tủ ủ thịt trưng bày ngay sảnh chính.",
                  "thumb": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=400&q=80"
                }
              ],
              "accentColor": "#C2410C",
              "backgroundColor": "#FAF1E8",
              "textColor": "#29201B",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footermulticolumn_11": {
            "id": "node_footermulticolumn_11",
            "type": "FooterMultiColumn",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "aboutText": "Mediterranean Garden Bistro — All-Day Artisanal Brunch, Wood-Fired Napoli Pizza & Sunset Acoustic Cocktails.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "08:00 – 23:00 Hàng ngày (Sunset Happy Hour 16:30 – 19:00)",
              "copyright": "© 2026 {{business.name}} Garden Bistro & Lounge. Bảo lưu mọi quyền.",
              "backgroundColor": "#1C1512",
              "accentColor": "#FB923C",
              "textColor": "#F5ECE6"
            },
            "childrenIds": []
          },
          "node_menuartisanbakery_4": {
            "id": "node_menuartisanbakery_4",
            "type": "MenuArtisanBakery",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "BÁNH SOURDOUGH LÒ CỦI 450°C · ALL-DAY BRUNCH & SPECIALTY COFFEE",
              "heading": "Bảng Thực Đơn Brunch Vườn Xanh, Bánh Nướng & Cà Phê — {{business.name}}",
              "subheading": "Bột bánh Sourdough và Pasta tươi được nhào cán thủ công mỗi sáng từ bột lúa mì Ý Caputo — bấm vào món để xem thành phần.",
              "seasonalStripTitle": "Mẻ Bánh Nóng & Đồ Uống Theo Mùa Hôm Nay",
              "items": [
                {
                  "name": "Smoked Salmon & Avocado Sourdough Benedict",
                  "boardCol": "All-Day Brunch",
                  "bakeTime": "07:00 Ra lò",
                  "price": "235.000đ",
                  "seasonal": true,
                  "desc": "Bánh mì men tự nhiên nướng giòn, cá hồi xông khói, trứng chần lòng đào & sốt Hollandaise.",
                  "ingredientsNote": "Men tự nhiên Levain ủ 72 giờ, cá hồi Na Uy xông khói lạnh, bơ sáp Đà Lạt & trứng gà thả vườn.",
                  "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85"
                },
                {
                  "name": "Brioche French Toast Trái Cây Rừng & Kem Mascarpone",
                  "boardCol": "All-Day Brunch",
                  "bakeTime": "07:30 Mẻ nóng",
                  "price": "185.000đ",
                  "seasonal": true,
                  "desc": "Dâu tây tươi Đà Lạt, việt quất, si-rô lá phong Canada & hạt dẻ cười rang giòn.",
                  "ingredientsNote": "Bánh Brioche bơ Pháp nướng áp chảo, kem phô mai Mascarpone Ý đánh bông nhẹ.",
                  "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Pizza Burrata Parma Ham & Dầu Truffle Trắng",
                  "boardCol": "Lò Củi 90 Giây",
                  "bakeTime": "11:00 Đỏ lửa",
                  "price": "325.000đ",
                  "seasonal": true,
                  "desc": "Viền bánh phồng xốp xém lửa củi, nguyên quả phô mai tươi Burrata béo mịn ở tâm.",
                  "ingredientsNote": "Bột lúa mì Caputo 00 Ý, phô mai tươi Burrata làm trong ngày, đùi heo muối Parma 24 tháng.",
                  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Tagliatelle Tươi Hải Sản & Cà Chua Cherry Nướng Củi",
                  "boardCol": "Lò Củi 90 Giây",
                  "bakeTime": "Cán tươi sáng nay",
                  "price": "295.000đ",
                  "seasonal": false,
                  "desc": "Sợi mỳ cán tay tươi dai mềm quyện tôm sú biển, nghêu lụa & rượu vang trắng.",
                  "ingredientsNote": "Trứng gà ta tươi cán bột Semolina, cà chua bi nướng củi sồi và lá Basil vườn nhà.",
                  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"
                },
                {
                  "name": "Pour-Over Specialty Arabica & Bánh Croissant Bơ Pháp",
                  "boardCol": "Coffee & Sunset",
                  "bakeTime": "Rang mộc mỗi sáng",
                  "price": "125.000đ",
                  "seasonal": true,
                  "desc": "Cà phê chiết xuất thủ công hương hoa trái chín dùng kèm bánh sừng bò ngàn lớp nóng giòn.",
                  "ingredientsNote": "Hạt Arabica Cầu Đất sơ chế Honey 1.650m, bơ AOP Isigny Pháp 27 lớp.",
                  "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Sangria Trái Cây Nhiệt Đới & Aperol Spritz Thảo Mộc",
                  "boardCol": "Coffee & Sunset",
                  "bakeTime": "16:30 Sunset Hour",
                  "price": "145.000đ / Ly",
                  "seasonal": false,
                  "desc": "Pha chế từ rượu vang Tây Ban Nha, cam vàng, đào tươi, quế hồi & hương thảo vườn nhà.",
                  "ingredientsNote": "Trái cây hữu cơ ủ lạnh 12 giờ cùng nhánh hương thảo tươi hái tại sân vườn.",
                  "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Giữ bàn sân vườn Brunch",
              "ctaHref": "#booking",
              "backgroundColor": "#FDFBF7",
              "textColor": "#29201B",
              "accentColor": "#C2410C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_smash_burger_gastropub",
    "name": "Mẫu 10 · Smash Burger, Craft Beer & Urban Gastropub",
    "description": "Phong cách Street Diner cá tính cho Smash Burger & 16 vòi bia tươi.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#F59E0B",
      "secondaryColor": "#0D0D10",
      "fontFamily": "Inter",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#0D0D10",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navdoublebar_1",
              "node_bannerburger_2",
              "node_aboutsplitstory_3",
              "node_menuburger_4",
              "node_highlightstatscounter_5",
              "node_pricingsetmenu3_6",
              "node_mosaic5_7",
              "node_trustfaqaccordion_8",
              "node_bookingsplitmap_9",
              "node_newspromocarousel_10",
              "node_footersplitmapcta_11"
            ]
          },
          "node_navdoublebar_1": {
            "id": "node_navdoublebar_1",
            "type": "NavDoubleBar",
            "parentId": "root",
            "props": {
              "openHours": "🍺 16 VÒI BIA THỦ CÔNG TƯƠI 2°C · HAPPY HOUR 16:00–19:00 MUA 2 TẶNG 1",
              "addressText": "{{business.address}}",
              "hotline": "{{business.phone}}",
              "brandName": "{{business.name}}",
              "logoUrl": "{{business.logo_url}}",
              "menuItems": [
                {
                  "label": "Kỹ nghệ Smash",
                  "href": "#about"
                },
                {
                  "label": "Burger & Taplist",
                  "href": "#menu"
                },
                {
                  "label": "Chuẩn Gastropub",
                  "href": "#highlights"
                },
                {
                  "label": "Combo Hội Bạn",
                  "href": "#pricing"
                },
                {
                  "label": "Không gian",
                  "href": "#gallery"
                },
                {
                  "label": "Ưu đãi",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn Taproom",
              "ctaHref": "#booking",
              "topBarBg": "#FFD000",
              "topBarTextColor": "#0D0D10",
              "backgroundColor": "#0D0D10",
              "textColor": "#FAFAFA",
              "accentColor": "#FFD000"
            },
            "childrenIds": []
          },
          "node_bannerburger_2": {
            "id": "node_bannerburger_2",
            "type": "BannerBurger",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "BÀN GANG 260°C • ÉP GIÒN CẠNH NGAY KHI GỌI",
              "titleLine1Left": "GIÒN RỤM",
              "titleLine1Accent": "SMASH.",
              "titleOutlineLine2": "BIA THỦ CÔNG.",
              "subtitle": "Bò ủ khô ép giòn viền ren trên chảo gang 260°C, phô mai Cheddar & 16 vòi Craft Beer.",
              "primaryCtaLabel": "Xem thực đơn Burger",
              "secondaryCtaLabel": "Đặt bàn Taproom",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85",
              "stickerTop": "100% DOUBLE DRY-AGED",
              "stickerBottom": "SMASH + CRAFT IPA • 189K",
              "marqueeItemsText": "★ 100% BÒ Ủ KHÔ XAY TƯƠI | ★ VIỀN REN MAILLARD GIÒN RỤM | ★ DOUBLE AGED CHEDDAR | ★ BÁNH BRIOCHE KHOAI TÂY TỰ NƯỚNG | ★ 16 VÒI BIA THỦ CÔNG 2°C",
              "backgroundColor": "#0D0D10",
              "textColor": "#FFFFFF",
              "accentColor": "#FFD000",
              "secondaryAccent": "#FF2A2A",
              "menuPreview": [
                {
                  "name": "Double Chaos Lace-Edge Smash",
                  "price": "$14.50",
                  "desc": "Double dry-aged beef patties, crispy caramelized edges, American cheddar, smoky lab sauce"
                },
                {
                  "name": "Hot Honey Nashville Crunch",
                  "price": "$13.50",
                  "desc": "24h buttermilk fried chicken thigh, fermented chili honey, house pickles, potato bun"
                },
                {
                  "name": "Truffle Parm Crinkle Fries & Shake",
                  "price": "$9.50",
                  "desc": "Double-fried crinkle fries, hand-spun salted malt custard shake"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutsplitstory_3": {
            "id": "node_aboutsplitstory_3",
            "type": "AboutSplitStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "NGHỆ THUẬT REACTION MAILLARD & PHÒNG LẠNH BIA TƯƠI",
              "heading": "Ép tươi trực tiếp trên bàn gang 260°C rực lửa trong đúng 90 giây",
              "paragraph1": "Khác với những miếng thịt dày nướng sẵn dễ bị khô, {{business.name}} phối trộn tỷ lệ vàng giữa ức bò Brisket, nạc vai Chuck và diềm thăn ủ khô, vo viên thoáng tay rồi ép mạnh xuống mặt gang rực nóng để tạo lớp vỏ caramel giòn rụm mà bên trong vẫn mọng nước.",
              "paragraph2": "Kết hợp cùng phòng lạnh Cold-Room bảo quản 16 thùng keg bia thủ công ở đúng 2°C dẫn thẳng ra tháp vòi đồng tại quầy bar — mỗi ngụm Hazy IPA hay Stout đen mượt đều giữ trọn lớp bọt kem mịn màng.",
              "imageUrl": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
              "badgeValue": "16 Vòi Tươi",
              "badgeLabel": "Craft Beer Cold-Room 2°C",
              "facts": [
                {
                  "text": "Bánh Potato Brioche nhào bơ Pháp nướng mới mỗi sáng tại bếp bánh riêng"
                },
                {
                  "text": "Khoai tây cắt tay chiên 2 lửa cùng mỡ bò thảo mộc & muối nấm Truffle"
                },
                {
                  "text": "Màn chiếu lớn xem trực tiếp Ngoại Hạng Anh, F1 & đêm nhạc Vinyl Indie Rock"
                }
              ],
              "ctaLabel": "Giữ bàn khu vực Taproom",
              "ctaHref": "#booking",
              "founderName": "Chef Alex Vũ & Brewmaster Duy",
              "founderRole": "Đồng sáng lập & Bếp trưởng Gastropub",
              "accentColor": "#F59E0B",
              "backgroundColor": "#141419",
              "textColor": "#F4F4F5",
              "cardBgColor": "#1D1D24"
            },
            "childrenIds": []
          },
          "node_highlightstatscounter_5": {
            "id": "node_highlightstatscounter_5",
            "type": "HighlightStatsCounter",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "stats": [
                {
                  "num": "260°C",
                  "label": "Chảo Gang Ép Viền Giòn Maillard"
                },
                {
                  "num": "16 Vòi",
                  "label": "Bia Thủ Công Tươi Lạnh 2°C"
                },
                {
                  "num": "100%",
                  "label": "Bò Ủ Khô Xay Tươi Trong Ngày"
                },
                {
                  "num": "4.9 ★",
                  "label": "3.100+ Tín Đồ Burger & Craft Beer"
                }
              ],
              "backgroundColor": "#18181F",
              "accentColor": "#FFD000",
              "textColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_pricingsetmenu3_6": {
            "id": "node_pricingsetmenu3_6",
            "type": "PricingSetMenu3",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Combo Smash Burger & Craft Beer Tiết Kiệm Cho Mọi Cuộc Vui",
              "subheading": "Áp dụng cả ngày cho ăn tại quán và đặt bàn nhóm xem thể thao hoặc liên hoan cuối tuần.",
              "tiers": [
                {
                  "name": "Solo Smash & Craft Pint",
                  "price": "189.000đ",
                  "unit": "/ 1 khách",
                  "items": "01 Classic Double Smash Burger | 01 Phần khoai tây chiên cắt tay sốt Garlic Herb | 01 Ly bia tươi Pale Ale 330ml hoặc Nước ngọt thủ công",
                  "featured": false
                },
                {
                  "name": "Double Date & Tasting Flight",
                  "price": "469.000đ",
                  "unit": "/ 2 khách (Best Seller)",
                  "items": "02 Smash Burger tự chọn (kể cả Truffle) | 01 Khay Cánh gà xông khói + Khoai Truffle Fries | 01 Khay thử 4 ly Craft Beer Flight",
                  "featured": true
                },
                {
                  "name": "Taproom Crew Feast",
                  "price": "1.290.000đ",
                  "unit": "/ 4–6 khách",
                  "items": "05 Smash Burger & Gà Nashville | Đại tiệc Nachos bò hầm + 12 Cánh gà + 2 Khoai lớn | 01 Tháp Bia Thủ Công Tươi 3 Lít mát lạnh",
                  "featured": false
                }
              ],
              "accentColor": "#F59E0B",
              "backgroundColor": "#0D0D10",
              "textColor": "#FAFAFA",
              "cardBgColor": "#17171D",
              "featuredCardBgColor": "#241B08"
            },
            "childrenIds": []
          },
          "node_mosaic5_7": {
            "id": "node_mosaic5_7",
            "type": "Mosaic5",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Không Khí Sôi Động Bên Quầy Taproom & Bếp Mở {{business.name}}",
              "subheading": "Ánh đèn neon ấm, nhạc Vinyl Rock/Hip-hop chất lừ và mùi thịt bò nướng bơ thơm nức mũi.",
              "images": [
                {
                  "url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80",
                  "caption": "Double Aged Cheddar Smash vừa ra khỏi bàn gang 260°C"
                },
                {
                  "url": "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80",
                  "caption": "Khay Tasting Flight 4 dòng bia thủ công tươi mới"
                },
                {
                  "url": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
                  "caption": "Khoai tây cắt tay phủ nấm Truffle & phô mai Ý"
                },
                {
                  "url": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80",
                  "caption": "Quầy Taproom 16 vòi đồng & ghế cao trực diện Bartender"
                },
                {
                  "url": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
                  "caption": "Sân hiên ngoài trời thoáng mát cho những đêm tụ tập"
                }
              ],
              "gap": 16,
              "borderRadius": 18,
              "rowHeight": 210,
              "backgroundColor": "#141419",
              "textColor": "#FAFAFA"
            },
            "childrenIds": []
          },
          "node_trustfaqaccordion_8": {
            "id": "node_trustfaqaccordion_8",
            "type": "TrustFaqAccordion",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "heading": "Hỏi Đáp Nhanh Trước Khi Ghé Taproom {{business.name}}",
              "faqs": [
                {
                  "q": "Smash Burger khác gì so với Burger miếng dày truyền thống?",
                  "a": "Thịt bò tươi được ép dẹt trực tiếp lên mặt gang 260°C giúp diện tích tiếp xúc nhiệt tối đa, tạo viền ren giòn rụm đậm hương khói bò nướng (phản ứng Maillard) trong khi kẹp đôi 2 lát cùng phô mai giúp nhân vẫn cực kỳ mọng nước."
                },
                {
                  "q": "Mình chưa rành bia thủ công thì có được nếm thử trước khi gọi không?",
                  "a": "Chắc chắn có! Bartender luôn mời bạn nếm thử miễn phí 2–3 vị bia trên vòi để chọn đúng gu (thơm trái cây nhẹ nhàng, đắng sảng khoái hay bia đen hương cà phê cacao)."
                },
                {
                  "q": "Quán có chiếu trực tiếp các trận cầu tâm điểm cuối tuần không?",
                  "a": "Chúng tôi trang bị hệ thống 3 màn hình lớn 4K chiếu trực tiếp Ngoại Hạng Anh, Champions League và chặng đua F1 — bạn nên đặt giữ bàn sớm qua {{business.phone}} trước giờ bóng lăn."
                },
                {
                  "q": "Có lựa chọn Burger chay hoặc cho trẻ em không cay không?",
                  "a": "Thực đơn có sẵn Portobello Mushroom Smash cho khách ăn chay và Kids Mini Cheese Burger không cay kèm sữa lắc Milkshake cho các bé."
                }
              ],
              "accentColor": "#F59E0B",
              "backgroundColor": "#0D0D10",
              "textColor": "#FAFAFA",
              "cardBgColor": "#17171D"
            },
            "childrenIds": []
          },
          "node_bookingsplitmap_9": {
            "id": "node_bookingsplitmap_9",
            "type": "BookingSplitMap",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Giữ Bàn Taproom & Chỉ Đường Tới {{business.name}}",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "weekdayHours": "Thứ 2 – Thứ 5: 11:00 – 00:00 (Happy Hour Bia Tươi 16:00 – 19:00)",
              "weekendHours": "Thứ 6 – Chủ Nhật: 11:00 – 01:30 Đêm (Live DJ & Thể Thao Cuối Tuần)",
              "mapEmbedUrl": "https://maps.google.com/maps?q=128%20Nguy%E1%BB%85n%20Hu%E1%BB%87%2C%20Qu%E1%BA%ADn%201%2C%20TP.HCM&t=&z=16&ie=UTF8&iwloc=&output=embed",
              "accentColor": "#F59E0B",
              "backgroundColor": "#141419",
              "textColor": "#FAFAFA",
              "cardBgColor": "#1D1D25"
            },
            "childrenIds": []
          },
          "node_newspromocarousel_10": {
            "id": "node_newspromocarousel_10",
            "type": "NewsPromoCarousel",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "DEAL CỰC CHÁY TẠI TAPROOM TUẦN NÀY",
              "heading": "Săn Mã Ưu Đãi Burger & Bia Tươi Độc Quyền Tại {{business.name}}",
              "subtitle": "Sao chép mã coupon bên dưới và đọc cho nhân viên khi gọi món hoặc ghi chú vào đơn đặt bàn.",
              "highlightNote": "Áp dụng đồng thời tích điểm thành viên · Hỗ trợ giữ ưu đãi trước tới 14 ngày",
              "promos": [
                {
                  "discountBig": "MUA 2 TẶNG 1",
                  "stubSub": "HAPPY HOUR IPA",
                  "title": "Khung Giờ Vàng Tan Tầm — Mua 2 Tặng 1 Toàn Bộ 16 Vòi Craft Beer",
                  "condition": "Áp dụng từ 16:00 – 19:00 Thứ Hai đến Thứ Sáu cho mọi dòng bia tươi rót trực tiếp tại vòi.",
                  "expiry": "16:00 – 19:00 (T2 – T6) · Không giới hạn số lần",
                  "audience": "Mọi bàn đặt trước",
                  "locationTag": "Khu Quầy Bar & Sân Hiên",
                  "code": "CRAFT2TANG1",
                  "image": "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=600&q=80"
                },
                {
                  "discountBig": "CHỈ 149K",
                  "stubSub": "BỮA TRƯA NHANH",
                  "title": "Smash Lunch Express — Burger Bò Đôi + Khoai Tây Chiên + Nước Ngọt",
                  "condition": "Ra món nóng hổi chỉ trong 7 phút cho dân văn phòng nạp năng lượng buổi trưa.",
                  "expiry": "11:00 – 14:00 (Thứ 2 – Thứ 6)",
                  "audience": "Khách ăn trưa tại quán",
                  "locationTag": "Toàn bộ không gian quán",
                  "code": "SMASH149",
                  "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
                }
              ],
              "ctaLabel": "Giữ bàn áp mã ngay",
              "ctaHref": "#booking",
              "backgroundColor": "#0D0D10",
              "textColor": "#FAFAFA",
              "accentColor": "#F59E0B"
            },
            "childrenIds": []
          },
          "node_footersplitmapcta_11": {
            "id": "node_footersplitmapcta_11",
            "type": "FooterSplitMapCta",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "brandBio": "Urban Smash Burger Diner & 16-Tap Craft Beer Gastropub — Thịt bò ủ khô ép giòn cạnh chuẩn Mỹ & bia thủ công tươi lạnh mỗi đêm.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "11:00 – 00:30 Hàng ngày (Thứ 6 – Thứ 7 mở đến 01:30 sáng)",
              "amenitiesList": "Đỗ ô tô miễn phí | Xuất hóa đơn VAT điện tử | Phòng VIP cách âm | Wifi tốc độ cao | Ghế trẻ em",
              "paymentMethods": "Visa · Mastercard · JCB · Apple Pay · VietQR Chuyển khoản",
              "qrCardTitle": "Quét QR Xem Danh Sách 16 Vòi Bia Hôm Nay",
              "qrCardSub": "Taplist bia mới được cập nhật theo mẻ ủ hàng tuần kèm mã giảm 15% cho lần ghé đầu tiên.",
              "qrCodeText": "LIVE TAPLIST · MENU",
              "qrCtaLabel": "Đặt bàn Taproom",
              "qrCtaHref": "#booking",
              "copyright": "© 2026 {{business.name}} Smash Burger & Craft Gastropub. Bảo lưu mọi quyền.",
              "backgroundColor": "#08080A",
              "textColor": "#F4F4F5",
              "accentColor": "#F59E0B"
            },
            "childrenIds": []
          },
          "node_menuburger_4": {
            "id": "node_menuburger_4",
            "type": "MenuBurger",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỰC ĐƠN SMASH BURGER & 16 VÒI BIA THỦ CÔNG",
              "heading": "CHẠM CHỌN MÓN ĐINH TẠI {{business.name}}",
              "subheading": "Bò tươi ủ khô ép xèo xèo trên chảo gang 260°C trong 90 giây — chọn nhanh theo danh mục bên dưới.",
              "allTabLabel": "Tất cả",
              "quickActionLabel": "Chọn món",
              "ctaHref": "#booking",
              "dishes": [
                {
                  "name": "Classic Double Cheddar Smash",
                  "category": "Smash Burgers",
                  "price": "165.000đ",
                  "sticker": "Best Seller",
                  "desc": "2 lớp bò ủ khô ép giòn cạnh, phô mai Mỹ Aged Cheddar đôi, hành tây caramel 4 giờ & sốt Secret House.",
                  "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Black Truffle & Swiss Mushroom Smash",
                  "category": "Smash Burgers",
                  "price": "195.000đ",
                  "sticker": "Mới",
                  "desc": "2 lớp bò Smash, nấm mỡ nâu áp chảo bơ tỏi, phô mai Thụy Sĩ Gruyère tan chảy & sốt Aioli nấm Truffle đen.",
                  "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "name": "Smoky Maple Bacon & Jalapeño Jam",
                  "category": "Smash Burgers",
                  "price": "189.000đ",
                  "sticker": "Cay 🔥",
                  "desc": "Ba rọi xông khói gỗ táo nướng si-rô lá phong giòn tan, mứt ớt Jalapeño cay ngọt & vòng hành chiên giòn.",
                  "image": "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Nashville Hot Crispy Chicken Brioche",
                  "category": "Món Nhắm & Fries",
                  "price": "155.000đ",
                  "sticker": "Cay 🔥",
                  "desc": "Đùi gà ướp buttermilk 24h chiên giòn sốt bơ ớt Nashville, bắp cải trộn Coleslaw táo xanh mát giòn.",
                  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Loaded Truffle Parmigiano Hand-Cut Fries",
                  "category": "Món Nhắm & Fries",
                  "price": "115.000đ",
                  "sticker": "Must Try",
                  "desc": "Khoai tây cắt tay chiên giòn phủ dầu nấm Truffle trắng, phô mai Parmigiano bào tuyết & ngò tây.",
                  "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Khay Thử 4 Vị Bia Thủ Công (4 × 180ml)",
                  "category": "16 Vòi Craft Beer",
                  "price": "195.000đ",
                  "sticker": "Taproom Hit",
                  "desc": "Tự chọn 4 dòng bia bất kỳ trên hệ thống 16 vòi: Passionfruit Wheat, Saigon Hazy IPA, Amber Ale & Stout.",
                  "image": "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "backgroundColor": "#FEF9C3",
              "textColor": "#09090B",
              "accentColor": "#EF4444",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_farm_to_table_organic",
    "name": "Mẫu 11 · Nông Trại Hữu Cơ Farm-to-Table & Bếp Sinh Thái",
    "description": "Bếp sinh thái mộc mạc phục vụ nông sản hữu cơ thu hoạch sớm mai.",
    "industry": "restaurant",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#1D3729",
      "secondaryColor": "#13241B",
      "fontFamily": "Georgia",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#F3EFE6",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_naveditorialsplit_1",
              "node_bannerorganic_2",
              "node_abouteditorialcards_3",
              "node_menuorganic_4",
              "node_highlightprocesssteps_5",
              "node_pricingsetmenu3_6",
              "node_gallerylightboxgrid_7",
              "node_trustsplitfaqguarantee_8",
              "node_bookingtableform_9",
              "node_newsevents3_10",
              "node_footernewsletter_11"
            ]
          },
          "node_naveditorialsplit_1": {
            "id": "node_naveditorialsplit_1",
            "type": "NavEditorialSplit",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "brandTagline": "FARM-TO-TABLE KITCHEN & ARTISAN ROASTERY",
              "serviceShiftText": "Thu hoạch sớm 05:30 AM · Bữa Trưa & Bữa Tối Theo Mùa 10:30–22:00",
              "phone": "{{business.phone}}",
              "menuItems": [
                {
                  "label": "Vườn & Đất sống",
                  "href": "#about"
                },
                {
                  "label": "Thực đơn Mùa gặt",
                  "href": "#menu"
                },
                {
                  "label": "Truy xuất 4km",
                  "href": "#highlights"
                },
                {
                  "label": "Gói Farm Dinner",
                  "href": "#pricing"
                },
                {
                  "label": "Nông trại",
                  "href": "#gallery"
                },
                {
                  "label": "Phiên chợ Xanh",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Đặt bàn Nhà Vườn",
              "ctaHref": "#booking",
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "accentColor": "#B47B2B"
            },
            "childrenIds": []
          },
          "node_bannerorganic_2": {
            "id": "node_bannerorganic_2",
            "type": "BannerOrganic",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "eyebrow": "BẾP NÔNG TRẠI TÁI SINH • THU HOẠCH BÌNH MINH",
              "titleLine1": "Ươm Từ Đất Lành,",
              "titleAccent": "Trọn Vị Nguyên Bản.",
              "subtitle": "Rau củ hữu cơ hái sớm cách bếp 4km, cá tầm suối lạnh và hương vị bếp củi ấm áp.",
              "primaryCtaLabel": "Đặt bàn nhà vườn",
              "secondaryCtaLabel": "Xem thực đơn mùa gặt",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85",
              "provenanceBadge": "Thu hoạch cách bếp 4km • 100% Nông trại Hữu cơ Chứng nhận",
              "stat1Val": "05:30 AM",
              "stat1Label": "Hái rau đẫm sương sớm",
              "stat2Val": "100%",
              "stat2Label": "Canh tác không hóa chất",
              "stat3Val": "4.0 KM",
              "stat3Label": "Từ nông trại về thẳng bếp",
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "accentColor": "#D49A42",
              "earthColor": "#8C583A",
              "menuPreview": [
                {
                  "name": "Dawn Heirloom Harvest Bowl",
                  "price": "$26",
                  "desc": "Morning-picked greens, ember-roasted heirloom carrots, sprouted grains, tahini silk"
                },
                {
                  "name": "Oak-Roasted Wild Maitake",
                  "price": "$32",
                  "desc": "Foraged forest mushrooms, smoked pine nut emulsion, cold-pressed thyme oil"
                },
                {
                  "name": "Raw Honeycomb & Black Fig Tart",
                  "price": "$15",
                  "desc": "Estate apiary wildflower honey, wood-roasted figs, stone-milled buckwheat pastry"
                }
              ]
            },
            "childrenIds": []
          },
          "node_abouteditorialcards_3": {
            "id": "node_abouteditorialcards_3",
            "type": "AboutEditorialCards",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "TRIẾT LÝ TỪ HẠT GIỐNG TỚI BÀN ĂN",
              "heading": "Khi người Đầu bếp và người Nông dân cùng viết nên thực đơn mỗi sớm mai",
              "intro": "Tại {{business.name}}, chúng tôi sở hữu khu vườn canh tác hữu cơ rộng 3,5 hecta ngay ngoại ô. Thực đơn không cố định quanh năm mà xoay chuyển tự nhiên theo những gì đất mẹ ban tặng tươi ngon nhất trong tuần.",
              "heroImage": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80",
              "values": [
                {
                  "title": "Dưới 4 Giờ Từ Lúc Hái Tới Khi Lên Đĩa",
                  "desc": "Cà chua heirloom, măng tây xanh, cải xoăn Kale và thảo mộc giữ trọn độ giòn ngọt cùng lượng vitamin tự nhiên cao nhất."
                },
                {
                  "title": "Đặc Sản Chăn Thả Tự Nhiên & Phô Mai Thủ Công",
                  "desc": "Gà đồi ăn bắp thảo mộc, cá tầm nuôi nước suối đầu nguồn lạnh quanh năm và phô mai Ricotta làm mới từ sữa trang trại."
                },
                {
                  "title": "Tuần Hoàn Xanh & Lên Men Tự Nhiên Kombucha",
                  "desc": "Không rác thải nhựa dùng một lần; vỏ trái cây và bã cà phê được ủ compost quay lại nuôi dưỡng khu vườn rau."
                }
              ],
              "ctaLabel": "Xem món ngon mùa gặt tuần này",
              "ctaHref": "#menu",
              "accentColor": "#2D5A3C",
              "backgroundColor": "#FAF8F3",
              "textColor": "#1D3729",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_highlightprocesssteps_5": {
            "id": "node_highlightprocesssteps_5",
            "type": "HighlightProcessSteps",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "MINH BẠCH NGUỒN GỐC NÔNG SẢN",
              "heading": "Chuẩn mực Farm-to-Table thật sự tại {{business.name}}",
              "subtitle": "Mọi gia đình dẫn con nhỏ tới dùng bữa đều có thể ghé thăm luống rau và khu ủ men ngay bên hiên nhà hàng.",
              "ourColumnTitle": "Nông Trại Sinh Thái {{business.name}}",
              "otherColumnTitle": "Chuỗi nhà hàng đại trà",
              "criteria": [
                {
                  "topic": "Thời gian từ thu hoạch tới bàn ăn",
                  "ourStandard": "Dưới 4 giờ — hái lúc 05:30 sáng cho ca phục vụ trưa và chiều cùng ngày",
                  "commonPractice": "Qua nhiều khâu trung gian bảo quản kho lạnh từ 3 – 7 ngày"
                },
                {
                  "topic": "Đất trồng & Phân bón",
                  "ourStandard": "Đất hữu cơ tái sinh 100% không thuốc trừ sâu hóa học, tưới nước suối sạch",
                  "commonPractice": "Rau thương phẩm canh tác đại trà khó kiểm soát dư lượng"
                },
                {
                  "topic": "Gia vị & Nước uống đi kèm",
                  "ourStandard": "Muối biển hầm niêu đất, mật ong rừng nguyên tổ & Kombucha lên men trái cây tươi",
                  "commonPractice": "Sốt đóng chai công nghiệp và si-rô hương liệu tổng hợp"
                }
              ],
              "sealBadge": "CHỨNG NHẬN ORGANIC & TRUY XUẤT QR",
              "sealTitle": "Tặng kèm giỏ rau thơm nhỏ mới cắt cho bàn gia đình cuối tuần",
              "sealText": "Mỗi cuối tuần, các bé đi cùng bố mẹ được trải nghiệm tự tay thu hoạch dâu tây & rau mầm tại khu nhà kính sinh thái.",
              "sealMetric": "Liên kết trực tiếp 12 hộ nông dân canh tác thuận tự nhiên",
              "ctaLabel": "Đặt bàn & Tham quan khu vườn",
              "ctaHref": "#booking",
              "backgroundColor": "#FAF8F3",
              "textColor": "#1D3729",
              "accentColor": "#2D5A3C",
              "featuredCardBgColor": "#162B20"
            },
            "childrenIds": []
          },
          "node_pricingsetmenu3_6": {
            "id": "node_pricingsetmenu3_6",
            "type": "PricingSetMenu3",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Thực Đơn Trải Nghiệm Nông Trại & Bàn Tiệc Gia Đình Xanh",
              "subheading": "Thiết kế trọn gói từ món khai vị vườn sớm, món chính nướng củi đến trà thảo mộc ấm.",
              "tiers": [
                {
                  "name": "Harvest Lunch Set",
                  "price": "340.000đ",
                  "unit": "/ khách",
                  "items": "Súp nấm rừng hạt dẻ | Salad 12 loại rau mầm Ricotta | Cá tầm suối áp chảo hoặc Gà đồi nướng mật ong | Trà Kombucha hoa cúc",
                  "featured": false
                },
                {
                  "name": "Mâm Sum Vầy Nhà Vườn (4 Khách)",
                  "price": "1.450.000đ",
                  "unit": "/ bàn 4 khách",
                  "items": "Bánh mì lúa mạch bơ thảo mộc & Salad vườn | Nguyên con Gà đồi nướng lò đất + Cá tầm suối sốt chanh | Củ quả nướng củi | Ấm trà Ô Long & Bánh Tart dâu tằm",
                  "featured": true
                },
                {
                  "name": "Farm Tour & Sunset Harvest Dinner",
                  "price": "790.000đ",
                  "unit": "/ khách (Từ 4 khách)",
                  "items": "30 phút dạo vườn hái rau cùng kỹ sư nông nghiệp | Thực đơn 6 món Farm-to-Table theo mùa | 02 Ly vang hữu cơ Biodynamic bên bếp lửa ngoài trời",
                  "featured": false
                }
              ],
              "accentColor": "#B47B2B",
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "cardBgColor": "#FFFFFF",
              "featuredCardBgColor": "#162B20"
            },
            "childrenIds": []
          },
          "node_gallerylightboxgrid_7": {
            "id": "node_gallerylightboxgrid_7",
            "type": "GalleryLightboxGrid",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "eyebrow": "NHẬT KÝ KHU VƯỜN & BÀN ĂN GỖ MỘC",
              "heading": "Hơi thở thiên nhiên trong từng góc nhỏ tại {{business.name}}",
              "subtitle": "Chạm vào từng khung hình để ngắm khu vườn hữu cơ, nhà gỗ thông và những đĩa thức ăn rực rỡ sắc màu tự nhiên.",
              "photos": [
                {
                  "title": "Luống rau hữu cơ đẫm sương sớm lúc bình minh",
                  "category": "Nông trại 4km",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Rổ rau củ giống cổ truyền vừa thu hoạch đưa thẳng vào bếp",
                  "category": "Món mùa gặt",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Bàn ăn gỗ sồi mộc bên khung cửa kính nhìn ra vườn cây xanh mát",
                  "category": "Không gian",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Cá tầm suối áp chảo thảo mộc tươi vừa cắt ngoài hiên",
                  "category": "Món mùa gặt",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Góc rang cà phê Arabica Cầu Đất & kệ chum ủ Kombucha trái cây",
                  "category": "Không gian",
                  "aspect": "normal",
                  "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "title": "Bàn tiệc tối ấm áp ánh nến sáp ong tự nhiên cho gia đình",
                  "category": "Không gian",
                  "aspect": "tall",
                  "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                }
              ],
              "backgroundColor": "#FAF8F3",
              "textColor": "#1D3729",
              "accentColor": "#2D5A3C"
            },
            "childrenIds": []
          },
          "node_trustsplitfaqguarantee_8": {
            "id": "node_trustsplitfaqguarantee_8",
            "type": "TrustSplitFaqGuarantee",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "BẢO CHỨNG NÔNG SẢN SẠCH & BỀN VỮNG",
              "heading": "Cam kết minh bạch từ nông trại tới bàn ăn tại {{business.name}}",
              "certCode": "CHỨNG NHẬN CANH TÁC HỮU CƠ & BẾP XANH KHÔNG HÓA CHẤT",
              "certTitle": "Kiểm định mẫu đất, nước tưới và độ tươi nguyên liệu định kỳ hàng tuần",
              "certDesc": "Chúng tôi công khai nhật ký gieo trồng và danh sách nông trại đối tác ngay trên bảng gỗ đầu sảnh để thực khách hoàn toàn yên tâm khi dùng bữa cùng trẻ nhỏ và ông bà.",
              "managerHotlineLabel": "Liên hệ Quản lý Nông trại & Đặt tiệc",
              "managerHotline": "{{business.phone}}",
              "partnersRibbon": "Vườn Hữu Cơ Cầu Đất | Trại Cá Tầm Suối Lạnh | Mật Ong Rừng Nguyên Tổ | Phô Mai Trang Trại Thủ Công",
              "pledges": [
                {
                  "code": "CAM KẾT 01",
                  "title": "Cân điện tử minh bạch tại bàn",
                  "desc": "Khách hàng trực tiếp kiểm tra hải sản bơi sống và trọng lượng thực tế đã trừ rổ trước khi bếp chế biến."
                },
                {
                  "code": "CAM KẾT 02",
                  "title": "Đổi món mới 100% không tính phí",
                  "desc": "Sẵn sàng chế biến lại hoặc đổi món ngay lập tức nếu độ chín hay hương vị chưa đúng yêu cầu của thực khách."
                },
                {
                  "code": "CAM KẾT 03",
                  "title": "Giá niêm yết rõ ràng · Không phí ẩn",
                  "desc": "Miễn phí khăn lạnh, trà thảo mộc chào mừng và không thu phụ phí phòng riêng với đoàn đặt bàn trước."
                },
                {
                  "code": "CAM KẾT 04",
                  "title": "Lưu mẫu kiểm định VSATTP 24 giờ",
                  "desc": "Tuân thủ nghiêm ngặt quy chuẩn bếp một chiều, nguồn nước lọc RO và lưu mẫu thực phẩm mỗi ca phục vụ."
                }
              ],
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "accentColor": "#2D5A3C",
              "featuredCardBgColor": "#162B20"
            },
            "childrenIds": []
          },
          "node_bookingtableform_9": {
            "id": "node_bookingtableform_9",
            "type": "BookingTableForm",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "heading": "Đặt Bàn Giữa Khu Vườn Xanh {{business.name}}",
              "subheading": "Ghi chú nếu gia đình bạn muốn đăng ký cho bé tham quan vườn rau 30 phút trước bữa trưa cuối tuần (hoàn toàn miễn phí) — hoặc gọi {{business.phone}}.",
              "submitLabel": "Xác Nhận Giữ Bàn Nhà Vườn",
              "accentColor": "#2D5A3C",
              "backgroundColor": "#FAF8F3",
              "textColor": "#1D3729"
            },
            "childrenIds": []
          },
          "node_newsevents3_10": {
            "id": "node_newsevents3_10",
            "type": "NewsEvents3",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "LỊCH HOẠT ĐỘNG NÔNG TRẠI & MÙA GẶT",
              "heading": "Phiên Chợ Nông Sản Sạch & Workshop Cuối Tuần Tại {{business.name}}",
              "subheading": "Kết nối gần hơn với thiên nhiên qua những buổi sáng thu hoạch rau và thưởng thức ẩm thực mùa mới.",
              "posts": [
                {
                  "category": "Phiên Chợ Xanh",
                  "date": "Sáng Thứ Bảy & Chủ Nhật · 07:30 – 11:00",
                  "venue": "Sân cỏ trước Nhà kính",
                  "title": "Phiên Chợ Nông Sản Hữu Cơ Cuối Tuần — Rau Tươi, Mật Ong & Bánh Lúa Mạch",
                  "excerpt": "Mua trực tiếp các loại rau củ vừa hái, trứng gà đồi, mứt dâu tằm nấu thủ công và bánh mì men tự nhiên từ các nông trại địa phương.",
                  "perk": "Tặng túi vải Canvas sinh thái cho thực khách dùng bữa trưa tại nhà hàng",
                  "details": "Hoạt động hoàn toàn miễn phí vé vào cổng, có quầy cà phê Arabica rang củi phục vụ sáng sớm.",
                  "img": "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Workshop Gia Đình",
                  "date": "Chiều Thứ Bảy · 15:00 – 17:00",
                  "venue": "Khu Vườn Thảo Mộc",
                  "title": "Bé Làm Nông Dân Nhí: Tự Tay Trồng Cây Thảo Mộc & Làm Bánh Phô Mai Tươi",
                  "excerpt": "Trải nghiệm gắn kết gia đình đầy ý nghĩa giúp trẻ hiểu và trân trọng hành trình tạo nên bữa ăn lành mạnh.",
                  "perk": "Miễn phí cho các bé khi gia đình đặt Mâm Sum Vầy Nhà Vườn tối Thứ Bảy",
                  "details": "Mỗi bé được mang chậu cây hương thảo/bạc hà tự trồng có gắn bảng tên riêng về nhà.",
                  "img": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "category": "Bàn Tiệc Mùa Gặt",
                  "date": "Đêm Trăng Rằm Hàng Tháng · 18:30",
                  "venue": "Bàn Dài Gỗ Thông Ngoài Trời",
                  "title": "Harvest Long-Table Dinner — Đêm Tiệc Bàn Dài Dưới Ánh Đèn Vườn & Rượu Vang Tự Nhiên",
                  "excerpt": "Thưởng thức thực đơn 6 món đặc biệt chỉ phục vụ duy nhất một đêm mỗi tháng cùng câu chuyện của người trồng trọt.",
                  "perk": "Giới hạn 24 ghế · Ưu đãi 15% cho khách đặt chỗ sớm trước 5 ngày",
                  "details": "Bao gồm hòa tấu Guitar Acoustic mộc mạc bên bếp lửa củi ấm áp.",
                  "img": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đăng ký tham dự",
              "ctaHref": "#booking",
              "accentColor": "#B47B2B",
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          },
          "node_footernewsletter_11": {
            "id": "node_footernewsletter_11",
            "type": "FooterNewsletter",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "brandName": "{{business.name}}",
              "tagline": "Regenerative Farm-to-Table Kitchen — Tôn vinh đất lành, nông sản thu hoạch sớm mai và bữa ăn nuôi dưỡng sự sống.",
              "newsletterTitle": "Nhận Thông Báo Mùa Nông Sản Mới & Quà Tặng Từ Khu Vườn",
              "newsletterDesc": "Đăng ký email để biết tuần này khu vườn {{business.name}} vào mùa trái ngọt nào và nhận voucher giảm 15% bữa tối nhà vườn.",
              "buttonLabel": "Kết Nối Khu Vườn",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "facebookUrl": "https://facebook.com",
              "instagramUrl": "https://instagram.com",
              "copyright": "© 2026 {{business.name}} Farm-to-Table Botanical Kitchen. Bảo lưu mọi quyền.",
              "accentColor": "#D49A42",
              "backgroundColor": "#13241B",
              "textColor": "#EAE5D9"
            },
            "childrenIds": []
          },
          "node_menuorganic_4": {
            "id": "node_menuorganic_4",
            "type": "MenuOrganic",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "THỰC ĐƠN MÙA GẶT HÔM NAY · FARM-TO-TABLE",
              "heading": "Hương Vị Thuần Khiết Của Nông Trại & Bếp Lửa Hồng — {{business.name}}",
              "subheading": "Mỗi món ăn đều ghi rõ thời điểm thu hoạch và nông trại thành viên cung ứng nguyên liệu trong ngày.",
              "allFilterLabel": "Tất cả mùa gặt",
              "dishes": [
                {
                  "name": "Salad 12 Loại Rau Mầm Sương Sớm & Phô Mai Ricotta Nhà Làm",
                  "tag": "Thu hoạch sáng nay",
                  "farmNote": "Hái lúc 05:30 AM · Vườn cách bếp 4km",
                  "price": "175.000đ",
                  "featured": true,
                  "desc": "Cà chua cổ truyền đủ sắc, quả sung tươi, hạt óc chó rang và sốt giấm táo ủ mật ong hoa dã quỳ.",
                  "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Gà Đồi Thảo Mộc Nướng Lò Đất & Mật Ong Hoa Cà Phê",
                  "tag": "Hữu cơ",
                  "farmNote": "Chăn thả tự nhiên · Củi nhãn khô",
                  "price": "365.000đ",
                  "featured": false,
                  "desc": "Gà thả đồi da giòn óng mật ong rừng, dùng kèm khoai lang mật nướng than và lá hương thảo tươi.",
                  "image": "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Cá Tầm Suối Lạnh Áp Chảo Sốt Chanh Vàng & Thì Là Vườn",
                  "tag": "Hữu cơ",
                  "farmNote": "Đánh bắt trong ngày · Giàu dưỡng chất",
                  "price": "390.000đ",
                  "featured": false,
                  "desc": "Thịt cá tầm săn ngọt tự nhiên, măng tây non hữu cơ nướng bơ lạt và sốt chanh vàng ủ muối.",
                  "image": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Súp Nấm Rừng Thông & Kem Hạt Dẻ Rang Bơ Thực Vật",
                  "tag": "Thuần chay",
                  "farmNote": "100% Thực vật · Ấm áp cao nguyên",
                  "price": "145.000đ",
                  "featured": false,
                  "desc": "Hương nấm thông thơm nồng quyện vị bùi béo của hạt dẻ rang và dầu ô-liu ép lạnh.",
                  "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80"
                },
                {
                  "name": "Bánh Tart Dâu Tằm Rừng & Trà Kombucha Hoa Hồng Ủ Chum",
                  "tag": "Thu hoạch sáng nay",
                  "farmNote": "Lên men tự nhiên · Ít đường thô",
                  "price": "135.000đ",
                  "featured": true,
                  "desc": "Vỏ bánh bơ hạt hạnh nhân giòn thơm, kem sữa chua trang trại thanh mát và ly Kombucha giàu lợi khuẩn.",
                  "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
                }
              ],
              "ctaLabel": "Đặt bàn nhà vườn hữu cơ",
              "ctaHref": "#booking",
              "backgroundColor": "#F3EFE6",
              "textColor": "#1D3729",
              "accentColor": "#2D5A3C",
              "cardBgColor": "#FFFFFF"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "preset_rooftop_sky_lounge",
    "name": "Mẫu 12 · Rooftop Sky Lounge, Tapas & Mixology Bar",
    "description": "Penthouse tầng 38 kính mờ sang trọng cho Mixology, Tapas & Vinyl.",
    "industry": "restaurant",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#E2A856",
      "secondaryColor": "#090B14",
      "fontFamily": "Georgia",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#090B14",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "node_navfloatingpill_1",
              "node_bannerrooftoplounge_2",
              "node_aboutfullbleedstory_3",
              "node_menurooftoplounge_4",
              "node_highlightbentogrid_5",
              "node_pricingprivateevent_6",
              "node_galleryfilmstrip_7",
              "node_trustreviewsummary_8",
              "node_bookingconciergesplit_9",
              "node_newseventschedule_10",
              "node_footerluxurycentered_11"
            ]
          },
          "node_navfloatingpill_1": {
            "id": "node_navfloatingpill_1",
            "type": "NavFloatingPill",
            "parentId": "root",
            "props": {
              "brandName": "{{business.name}}",
              "tagline": "PENTHOUSE 38 • SKY MIXOLOGY & TAPAS SALON",
              "leftMenu": [
                {
                  "label": "Tầm nhìn 360°",
                  "href": "#about"
                },
                {
                  "label": "Mixology & Tapas",
                  "href": "#menu"
                },
                {
                  "label": "Không gian",
                  "href": "#highlights"
                }
              ],
              "rightMenu": [
                {
                  "label": "Sofa & Private Party",
                  "href": "#pricing"
                },
                {
                  "label": "Kiến trúc đêm",
                  "href": "#gallery"
                },
                {
                  "label": "Lịch DJ & Jazz",
                  "href": "#news"
                }
              ],
              "ctaLabel": "Giữ Sofa Skyline",
              "ctaHref": "#booking",
              "textColor": "#F3F0FA",
              "wrapperBg": "#090B14",
              "pillBg": "#131728",
              "accentColor": "#E2A856"
            },
            "childrenIds": []
          },
          "node_bannerrooftoplounge_2": {
            "id": "node_bannerrooftoplounge_2",
            "type": "BannerRooftopLounge",
            "parentId": "root",
            "props": {
              "sectionId": "hero",
              "verticalRailText": "PENTHOUSE 38 • MIXOLOGY & RARE VINTAGES",
              "eyebrow": "PENTHOUSE TẦNG 38 • MIXOLOGY & TAPAS",
              "titleLine1": "Đêm Giả Kim",
              "titleAccent": "Trên Đỉnh Chân Trời",
              "titleLine3": "Thành Phố.",
              "subtitle": "Ngắm trọn chân trời tầng 38 cùng Cocktail thảo mộc chưng cất, Tapas & nhạc Vinyl.",
              "primaryCtaLabel": "Giữ chỗ Rooftop",
              "secondaryCtaLabel": "Xem thực đơn Cocktail",
              "primaryCtaHref": "#booking",
              "secondaryCtaHref": "#menu",
              "ctaBehavior": "anchor",
              "featureImage": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85",
              "backdropImage": "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1600&q=85",
              "drinkBadge": "SIGNATURE POUR • NO. 08",
              "drinkTitle": "Smoked Saffron & Blood Orange Negroni",
              "drinkNotes": "24% ABV • Đá Pha Lê Khắc Tay • Khói Gỗ Tuyết Tùng",
              "openHoursText": "Mỗi đêm • 17:00 – 02:00 Khuya",
              "musicLineupText": "Tối nay • Analog Vinyl & Nu-Jazz Set • 21:00",
              "loungeFloorText": "Sân Thượng Tầng 38 • Thang Máy Riêng Sảnh VIP",
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856",
              "menuPreview": [
                {
                  "name": "Velvet Horizon Smoked Negroni",
                  "price": "$24",
                  "desc": "Barrel-aged botanical gin, saffron vermouth, Sicilian blood orange mist, crystal sphere ice"
                },
                {
                  "name": "Dom Pérignon Vintage 2013 (By the Flute)",
                  "price": "$58",
                  "desc": "Chilled to 8°C, served with Oscietra caviar brioche toast & roasted hazelnuts"
                },
                {
                  "name": "Yuzu & Champagne Clarified Milk Punch",
                  "price": "$26",
                  "desc": "Kochi yuzu peel, aged white rum, jasmine green tea clarification, edible gold prism"
                }
              ]
            },
            "childrenIds": []
          },
          "node_aboutfullbleedstory_3": {
            "id": "node_aboutfullbleedstory_3",
            "type": "AboutFullBleedStory",
            "parentId": "root",
            "props": {
              "sectionId": "about",
              "eyebrow": "NGHỆ THUẬT PHA CHẾ ĐƯƠNG ĐẠI GIỮA TẦNG MÂY",
              "heading": "Khi hoàng hôn tắt, thế giới hương khói, pha lê & Hi-Fi thức giấc",
              "quote": "Tại tầng 38 của {{business.name}}, mỗi ly Cocktail là một tác phẩm giả kim kết hợp thảo mộc bản địa chưng cất chân không Rotary Evaporator cùng kỹ thuật chạm khắc đá nguyên khối tinh khiết không bọt khí.",
              "founderName": "Head Mixologist Julian Trần",
              "founderRole": "Quán quân Cocktail Đông Nam Á & Giám đốc Sáng tạo Đồ uống",
              "backgroundImage": "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1800&q=80",
              "primaryCtaLabel": "Khám phá bộ sưu tập Signature Pour",
              "primaryCtaHref": "#menu",
              "secondaryCtaLabel": "Tư vấn Private Cocktail Party",
              "secondaryCtaHref": "#pricing",
              "stats": [
                {
                  "value": "Tầng 38",
                  "label": "Tầm Nhìn Panorama 360°"
                },
                {
                  "value": "32 Công Thức",
                  "label": "Bespoke Cocktail & Rare Spirits"
                },
                {
                  "value": "02:00 AM",
                  "label": "Vinyl Lounge & Late-Night Tapas"
                }
              ],
              "accentColor": "#E2A856",
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA"
            },
            "childrenIds": []
          },
          "node_highlightbentogrid_5": {
            "id": "node_highlightbentogrid_5",
            "type": "HighlightBentoGrid",
            "parentId": "root",
            "props": {
              "sectionId": "highlights",
              "eyebrow": "BỐN DẤU ẤN TRÊN ĐỈNH SKYLINE",
              "heading": "Trải nghiệm đêm tiệc đa giác quan chỉ có tại tầng 38 {{business.name}}",
              "subtitle": "Từ ghế Sofa sát vách kính không điểm mù lúc hoàng hôn đến phòng nghe nhạc Vinyl Hi-Fi tinh tuyển.",
              "tiles": [
                {
                  "badge": "NGHỆ THUẬT LỬA · 750°C",
                  "metric": "Than trắng Binchotan Nhật Bản",
                  "title": "Khóa trọn độ mọng ngọt bên trong lớp vỏ nướng thơm giòn",
                  "desc": "Không khói độc, tỏa bức xạ hồng ngoại giúp thớ thịt bò và hải sản chín đều từ tâm mà vẫn mọng nước.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                },
                {
                  "badge": "NGUỒN TƯƠI · 05:30 SÁNG",
                  "metric": "24 Bể oxy tuần hoàn nước biển",
                  "title": "Hải sản bơi sống tuyển chọn trực tiếp từ ghe lưới ngày",
                  "desc": "Kiểm soát độ mặn và nhiệt độ nước biển chuẩn tự nhiên cho từng loài.",
                  "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "NƯỚC SỐT · 36 GIỜ",
                  "metric": "100% Thảo mộc & xương hầm tự nhiên",
                  "title": "Nói không với bột ngọt công nghiệp và phụ gia tạo màu",
                  "desc": "Vị ngọt hậu thanh tao chiết xuất từ xương ống, rau củ nướng và rượu vang.",
                  "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
                },
                {
                  "badge": "HẦM VANG · 14°C CHUẨN",
                  "metric": "120+ Nhãn vang Cựu & Tân Thế Giới",
                  "title": "Sommelier tư vấn kết hợp hương vị nâng tầm từng món ăn",
                  "desc": "Từ Sauvignon Blanc thanh mát cho hải sản đến Bordeaux cổ điển cho món nướng.",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
                }
              ],
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856"
            },
            "childrenIds": []
          },
          "node_pricingprivateevent_6": {
            "id": "node_pricingprivateevent_6",
            "type": "PricingPrivateEvent",
            "parentId": "root",
            "props": {
              "sectionId": "pricing",
              "heading": "Tiệc kỷ niệm, sinh nhật thượng lưu & sự kiện riêng trên tầng 38",
              "description": "Sở hữu phòng tiệc riêng sức chứa 10 – 80 khách tại {{business.name}} với kịch bản trang trí cá nhân hóa.",
              "startingPrice": "Từ 4.500.000đ / Bàn 10 Khách",
              "ctaLabel": "Liên hệ Concierge giữ vị trí VIP",
              "eventImage": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80",
              "accentColor": "#E2A856",
              "backgroundColor": "#101423",
              "textColor": "#F3F0FA",
              "eyebrow": "GÓI BÀN SOFA VIP & BAO TRỌN SÂN THƯỢNG",
              "subtitle": "Tất cả gói đặt trước đều có lối đi thang máy VIP riêng không cần chờ đợi tại sảnh tầng trệt.",
              "packages": [
                {
                  "name": "Sunset Balcony Table (2–4 Khách)",
                  "badge": "Ngắm Hoàng Hôn 17:30",
                  "price": "1.590.000đ",
                  "unit": "/ gói trọn bàn",
                  "capacity": "Bàn đôi hoặc nhóm 4 sát lan can kính hướng Tây",
                  "includes": "04 Ly Signature Cocktail tự chọn | 01 Khay Tapas Địa Trung Hải & Bánh Focaccia nóng | Setup nến pha lê & hoa tươi cho dịp hẹn hò kỷ niệm"
                },
                {
                  "name": "Skyline VIP Sofa & Champagne (6–10 Khách)",
                  "badge": "Vị Trí Đẹp Nhất Đêm",
                  "price": "4.800.000đ",
                  "unit": "/ khu Sofa trung tâm",
                  "capacity": "Sofa vòng cung trực diện DJ Booth & Skyline",
                  "includes": "01 Chai Champagne Pháp ướp lạnh pháo sáng hoặc Single Malt 12Y | Khay Jamón Ibérico + Wagyu Tataki + Hàu Pháp | Quản gia phục vụ riêng suốt buổi tối"
                },
                {
                  "name": "Private Penthouse Exclusive Gala (40–120 Khách)",
                  "badge": "Sự Kiện Thương Hiệu & Countdown",
                  "price": "Từ 850.000đ",
                  "unit": "/ khách",
                  "capacity": "Bao trọn phân khu Sân thượng hoặc Toàn bộ Tầng 38",
                  "includes": "Tiệc Canapé & Free-flow Signature Cocktails 3 giờ | Hệ thống âm thanh DJ, ánh sáng trình chiếu Logo thương hiệu | Xuất hóa đơn VAT doanh nghiệp"
                }
              ],
              "ctaHref": "#booking",
              "cardBgColor": "#171C30"
            },
            "childrenIds": []
          },
          "node_galleryfilmstrip_7": {
            "id": "node_galleryfilmstrip_7",
            "type": "GalleryFilmstrip",
            "parentId": "root",
            "props": {
              "sectionId": "gallery",
              "heading": "Kiến Trúc Kính Ánh Xạ, Đá Cẩm Thạch Xuyên Sáng & Biển Đèn Thành Phố",
              "frames": [
                {
                  "url": "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=800&q=80",
                  "cap": "Ban công kính không viền tầng 38 ôm trọn hoàng hôn & ánh đèn đêm"
                },
                {
                  "url": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
                  "cap": "Quầy Mixology đá Onyx xuyên sáng — nơi Bartender pha chế theo tâm trạng riêng"
                },
                {
                  "url": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
                  "cap": "Phòng kính Cigar & Rare Vintage Cellar cách âm riêng tư tiếp đãi đối tác"
                }
              ],
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856",
              "cardBorderColor": "rgba(226, 168, 86, 0.35)"
            },
            "childrenIds": []
          },
          "node_trustreviewsummary_8": {
            "id": "node_trustreviewsummary_8",
            "type": "TrustReviewSummary",
            "parentId": "root",
            "props": {
              "sectionId": "reviews",
              "eyebrow": "ĐIỂM ĐẾN VỀ ĐÊM ĐƯỢC YÊU THÍCH NHẤT",
              "heading": "4.9★ Từ Hơn 2.450+ Thực Khách Sành Cocktail & Du Khách Quốc Tế",
              "overallScore": "4.9",
              "totalReviewsText": "Dựa trên 2.480+ đánh giá xác thực trên Google Maps, TripAdvisor & Nightlife Guide",
              "highlightBadge": "Top Rooftop Cocktail & Skyline View đáng trải nghiệm nhất năm",
              "reviews": [
                {
                  "author": "Anh Marcus Lê · Kiến trúc sư",
                  "platform": "Google Maps · 5.0★",
                  "dishOrdered": "Smoked Saffron Negroni & Sofa Ban Công",
                  "comment": "View tầng 38 lúc 18:00 khi thành phố vừa lên đèn đẹp ngoạn mục. Bartender hỏi rất kỹ gu vị chua – khói của mình để pha riêng một ly ngoài menu cực kỳ tinh tế."
                },
                {
                  "author": "Chị Hạ Vi · Giám đốc Marketing",
                  "platform": "TripAdvisor · 5.0★",
                  "dishOrdered": "Tiệc sinh nhật VIP Sofa 10 khách",
                  "comment": "Nhạc Vinyl Nu-Jazz sang và vừa đủ độ chill để cả nhóm vẫn trò chuyện thoải mái chứ không bị ồn chói tai. Khay đùi heo muối Iberico và Wagyu Tataki ngon chuẩn Fine Dining!"
                },
                {
                  "author": "Daniel & Sophie · Du khách Paris",
                  "platform": "TripAdvisor · 5.0★",
                  "dishOrdered": "Clarified Shan Tea Gimlet & Sunset Tapas",
                  "comment": "Một trong những quầy Cocktail ấn tượng nhất chuyến đi châu Á của chúng tôi. Cách họ đưa trà cổ thụ Việt Nam vào ly Gimlet trong suốt thật sự đẳng cấp."
                }
              ],
              "backgroundColor": "#101423",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856",
              "cardBgColor": "#171C30",
              "featuredCardBgColor": "#1B2038"
            },
            "childrenIds": []
          },
          "node_bookingconciergesplit_9": {
            "id": "node_bookingconciergesplit_9",
            "type": "BookingConciergeSplit",
            "parentId": "root",
            "props": {
              "sectionId": "booking",
              "eyebrow": "GIỮ BÀN BAN CÔNG HOÀNG HÔN & SOFA ĐÊM NHẠC",
              "heading": "Chọn khung giờ & vị trí ngắm cảnh đẹp nhất trên tầng 38 {{business.name}}",
              "subtitle": "Dãy bàn sát lan can kính lúc hoàng hôn (17:30 – 19:00) và Sofa trực diện Vinyl DJ sau 21:00 thường kín chỗ sớm — hãy khóa vị trí của bạn ngay.",
              "seatingZones": "Ban Công Kính Panorama 360° | Quầy Mixology Trực Diện Bartender | Sofa VIP Skyline Lounge | Phòng Kính Private Wine & Cigar",
              "conciergePerk": "Lối đi thang máy tốc độ cao riêng tại sảnh VIP · Tặng Welcome Shot thảo mộc & pháo sáng bàn sinh nhật",
              "hotline": "{{business.phone}}",
              "submitLabel": "Xác nhận giữ vị trí Rooftop",
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856",
              "cardBgColor": "#131728"
            },
            "childrenIds": []
          },
          "node_newseventschedule_10": {
            "id": "node_newseventschedule_10",
            "type": "NewsEventSchedule",
            "parentId": "root",
            "props": {
              "sectionId": "news",
              "eyebrow": "LỊCH GUEST SHIFT BARTENDER & ĐÊM NHẠC TẦNG 38",
              "heading": "Nhịp Đêm Rực Rỡ Hàng Tuần Tại {{business.name}}",
              "subheading": "Không thu phụ phí vé vào cửa cho thực khách có mã đặt bàn trước qua Website hoặc Hotline {{business.phone}}.",
              "events": [
                {
                  "day": "20",
                  "month": "TH12",
                  "weekday": "THỨ SÁU",
                  "time": "20:30 – 00:30",
                  "tag": "Asia Top 50 Guest Shift",
                  "venue": "Quầy Chính Onyx Mixology Bar",
                  "host": "Guest Mixologist từ Tokyo & Bangkok",
                  "seatStatus": "Chỉ còn 05 ghế quầy bar",
                  "title": "Đêm Giao Lưu Pha Chế: 04 Công Thức Cocktail Giới Hạn Duy Nhất Một Đêm",
                  "desc": "Thưởng thức bộ sưu tập Cocktail sáng tạo độc quyền kết hợp rượu chưng cất thủ công Nhật Bản và thảo mộc nhiệt đới.",
                  "perk": "Ưu tiên giữ ghế trực diện quầy pha chế cho khách đặt trước 19:00",
                  "image": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80"
                },
                {
                  "day": "21",
                  "month": "TH12",
                  "weekday": "THỨ BẢY",
                  "time": "17:30 – 23:30",
                  "tag": "Sunset Saxophone & Vinyl",
                  "venue": "Ban Công Sân Thượng Panorama",
                  "host": "Live Saxophonist & Analog Vinyl Selector",
                  "seatStatus": "Còn 04 bàn ban công",
                  "title": "Golden Hour Trên Tầng 38: Hòa Tấu Saxophone Hoàng Hôn & Champagne Ướp Lạnh",
                  "desc": "Đón khoảnh khắc mặt trời lặn nhuộm vàng toàn thành phố cùng ưu đãi đặc biệt cho dòng Champagne & Sparkling Wine.",
                  "perk": "Mua 1 Tặng 1 Sunset Aperitivo Cocktail từ 17:00 – 19:00",
                  "image": "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=500&q=80"
                }
              ],
              "ctaLabel": "Giữ Bàn Đêm Sự Kiện",
              "ctaHref": "#booking",
              "accentColor": "#E2A856",
              "backgroundColor": "#101423",
              "textColor": "#F3F0FA",
              "cardBgColor": "#171C30"
            },
            "childrenIds": []
          },
          "node_footerluxurycentered_11": {
            "id": "node_footerluxurycentered_11",
            "type": "FooterLuxuryCentered",
            "parentId": "root",
            "props": {
              "sectionId": "footer",
              "ctaEyebrow": "SKYLINE RESERVATIONS & VIP CONCIERGE",
              "ctaHeading": "Hẹn Gặp Bạn Trên Tầng 38 Đầy Mê Hoặc Của {{business.name}} Tối Nay",
              "ctaButtonLabel": "Giữ Chỗ Rooftop Ngay",
              "ctaButtonHref": "#booking",
              "brandName": "{{business.name}}",
              "brandTagline": "PENTHOUSE 38 • BESPOKE MIXOLOGY • SKYLINE TAPAS & VINYL",
              "address": "Tầng 38 Penthouse — {{business.address}}",
              "openHours": "Đón khách mỗi tối: 17:00 – 02:00 (Dress code: Smart Casual / Chic)",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "copyright": "© 2026 {{business.name}} Rooftop Sky Lounge & Mixology Bar. Bảo lưu mọi quyền.",
              "backgroundColor": "#05070D",
              "textColor": "#E6E2F2",
              "accentColor": "#E2A856"
            },
            "childrenIds": []
          },
          "node_menurooftoplounge_4": {
            "id": "node_menurooftoplounge_4",
            "type": "MenuRooftopLounge",
            "parentId": "root",
            "props": {
              "sectionId": "menu",
              "eyebrow": "SIGNATURE MIXOLOGY & IBERIAN SKY TAPAS",
              "heading": "Bản Đồ Hương Vị Cocktail Thủ Công & Tapas Đêm Tại {{business.name}}",
              "subheading": "Mỗi ly Cocktail và đĩa Tapas đi kèm thanh biểu thị sắc thái hương vị giúp quý khách chọn đúng gu thưởng thức trên tầng 38.",
              "items": [
                {
                  "name": "Smoked Saffron & Blood Orange Negroni",
                  "category": "Signature Cocktail",
                  "price": "290.000đ",
                  "flavorLabel": "Khói tuyết tùng & Đắng ngọt sâu",
                  "flavorScore": 88,
                  "featured": true,
                  "desc": "Phục vụ trong lồng kính ngập khói gỗ tuyết tùng thơm trầm ấm, đánh thức khứu giác đầy quyến rũ.",
                  "image": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Clarified Yuzu & Shan Tuyết Tea Gimlet",
                  "category": "Signature Cocktail",
                  "price": "275.000đ",
                  "flavorLabel": "Chua thanh Yuzu & Mượt như nhung",
                  "flavorScore": 75,
                  "featured": true,
                  "desc": "Lọc trong suốt qua kỹ thuật Milk-Clarification kết hợp trà cổ thụ và trái Yuzu Nhật thanh tao.",
                  "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Khay Đùi Heo Muối Jamón Ibérico 48 Tháng & Caviar",
                  "category": "Skyline Tapas",
                  "price": "680.000đ",
                  "flavorLabel": "Đậm vị hạt sồi & Béo ngậy Umami",
                  "flavorScore": 94,
                  "featured": true,
                  "desc": "Lát thịt Jamón Ibérico vân mỡ béo bùi tan trên đầu lưỡi, kèm ô-liu Manzanilla và phô mai Manchego.",
                  "image": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Thăn Bò Wagyu Tataki Khò Lửa & Sốt Ponzu Truffle",
                  "category": "Late-Night Tapas",
                  "price": "540.000đ",
                  "flavorLabel": "Thơm xém lửa & Đậm đà Truffle",
                  "flavorScore": 86,
                  "featured": false,
                  "desc": "Bên ngoài xém lửa thơm nồng, bên trong đỏ hồng mềm mọng chấm sốt Ponzu nấm Truffle đen.",
                  "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Dom Pérignon Vintage Brut (Phục vụ theo Ly)",
                  "category": "Champagne & Wine",
                  "price": "790.000đ",
                  "flavorLabel": "Thanh khoáng & Sủi tăm mịn",
                  "flavorScore": 70,
                  "featured": false,
                  "desc": "Ướp chuẩn hầm 8°C bung tỏa nốt hương bánh Brioche nướng bơ và hạnh nhân trắng.",
                  "image": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80"
                },
                {
                  "name": "Yuzu Blossom Fizz Không Cồn Thanh Khiết",
                  "category": "Zero-Proof Mocktail",
                  "price": "195.000đ",
                  "flavorLabel": "Ngọt dịu & Sảng khoái hương hoa",
                  "flavorScore": 64,
                  "featured": false,
                  "desc": "Dành cho thực khách không dùng cồn nhưng vẫn muốn tận hưởng trọn vẹn nghệ thuật Mixology đêm.",
                  "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
                }
              ],
              "ctaLabel": "Giữ bàn thưởng thức tối nay",
              "ctaHref": "#booking",
              "backgroundColor": "#090B14",
              "textColor": "#F3F0FA",
              "accentColor": "#E2A856",
              "cardBgColor": "#121626"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "tpl-salon-spa-luxury",
    "name": "Salon & Spa Cao cấp",
    "description": "Thiết kế thanh nhã cho Hair Salon & Spa, tích hợp đặt lịch nhanh.",
    "industry": "salon",
    "theme_mode": "light",
    "thumbnail_url": "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#db2777",
      "secondaryColor": "#1e293b",
      "fontFamily": "Inter",
      "themeMode": "light",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#ffffff",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "nav_1",
              "hero_1",
              "features_1",
              "pricing_1",
              "mosaic_1",
              "reviews_1",
              "footer_1"
            ]
          },
          "nav_1": {
            "id": "nav_1",
            "parentId": "root",
            "type": "NavClassic",
            "props": {
              "logoUrl": "{{business.logo_url}}",
              "brandName": "{{business.name}}",
              "menuItems": [
                {
                  "label": "Trang chủ",
                  "href": "/"
                },
                {
                  "label": "Liệu trình",
                  "href": "#pricing"
                },
                {
                  "label": "Lookbook",
                  "href": "#gallery"
                },
                {
                  "label": "Khách hàng",
                  "href": "#reviews"
                }
              ],
              "ctaLabel": "Đặt lịch: {{business.phone}}",
              "ctaHref": "#pricing",
              "backgroundColor": "#ffffff",
              "textColor": "#1e293b",
              "accentColor": "#db2777",
              "sticky": true
            },
            "childrenIds": []
          },
          "hero_1": {
            "id": "hero_1",
            "parentId": "root",
            "type": "HeroBanner",
            "props": {
              "title": "Đánh Thức Vẻ Đẹp Tự Nhiên & Thư Giãn Trọn Vẹn Tại {{business.name}}",
              "subtitle": "Liệu trình chăm sóc da, tạo mẫu tóc và trị liệu thảo mộc chuẩn quốc tế.",
              "backgroundImage": "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
              "overlayOpacity": 50,
              "ctaText": "Đặt lịch hẹn chuyên viên",
              "ctaUrl": "#pricing",
              "ctaColor": "#db2777",
              "accentColor": "#db2777",
              "textColor": "#ffffff",
              "align": "center",
              "paddingY": 120,
              "paddingX": 32
            },
            "childrenIds": []
          },
          "features_1": {
            "id": "features_1",
            "parentId": "root",
            "type": "HighlightFeatures3",
            "props": {
              "sectionId": "highlights",
              "heading": "Trải Nghiệm Chăm Sóc Độc Bản Tại {{business.name}}",
              "cards": [
                {
                  "title": "Mỹ Phẩm Hữu Cơ Thuần Chay",
                  "desc": "100% tinh chất thảo mộc thiên nhiên nhập khẩu châu Âu, an toàn cho cả làn da nhạy cảm nhất."
                },
                {
                  "title": "Chuyên Viên Tay Nghề Cao",
                  "desc": "Đội ngũ Stylist & Therapist trên 8 năm kinh nghiệm, tư vấn phác đồ cá nhân hóa 1:1."
                },
                {
                  "title": "Phòng Trị Liệu Hương Tinh Dầu",
                  "desc": "Không gian yên tĩnh tuyệt đối với âm nhạc thiền định và trà hoa cúc thảo mộc chào đón."
                }
              ],
              "accentColor": "#db2777",
              "backgroundColor": "#fdf2f8",
              "textColor": "#1e293b",
              "cardBgColor": "#ffffff"
            },
            "childrenIds": []
          },
          "pricing_1": {
            "id": "pricing_1",
            "parentId": "root",
            "type": "PricingSetMenu3",
            "props": {
              "sectionId": "pricing",
              "heading": "Bảng Giá Gói Liệu Trình Nổi Bật Tại {{business.name}}",
              "subheading": "Ưu đãi giảm 15% cho khách hàng lần đầu đặt lịch trực tuyến.",
              "tiers": [
                {
                  "name": "Gội Đầu Dưỡng Sinh Thảo Dược",
                  "price": "290.000đ",
                  "unit": "/ buổi",
                  "items": "Gội canh thảo mộc 12 vị nấu tươi | Massage cổ vai gáy đá nóng 45 phút | Ngâm chân muối hồng Himalaya",
                  "featured": false
                },
                {
                  "name": "Combo Tái Tạo Da & Thư Giãn Toàn Thân",
                  "price": "890.000đ",
                  "unit": "/ gói",
                  "items": "Soi da chuyên sâu & Cấp ẩm Collagen tươi | Massage Body tinh dầu hoa hồng 60 phút | Đắp mặt nạ vàng 24K | Tặng trà dưỡng nhan",
                  "featured": true
                },
                {
                  "name": "Tạo Kiểu & Phục Hồi Tóc Keratin",
                  "price": "1.350.000đ",
                  "unit": "/ gói",
                  "items": "Thiết kế kiểu tóc cùng Master Stylist | Hấp phục hồi Keratin chuyên sâu | Tinh dầu dưỡng bóng mượt chuẩn Salon",
                  "featured": false
                }
              ],
              "accentColor": "#db2777",
              "backgroundColor": "#ffffff",
              "textColor": "#1e293b",
              "cardBgColor": "#fdf2f8",
              "featuredCardBgColor": "#500724"
            },
            "childrenIds": []
          },
          "mosaic_1": {
            "id": "mosaic_1",
            "parentId": "root",
            "type": "Mosaic5",
            "props": {
              "sectionId": "gallery",
              "heading": "Không Gian Thư Giãn & Lookbook {{business.name}}",
              "subheading": "Nơi mỗi phút giây đều dành trọn cho sự nâng niu cơ thể và tâm trí của bạn.",
              "images": [
                {
                  "url": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
                  "caption": "Phòng Spa trị liệu đá nóng cao cấp"
                },
                {
                  "url": "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
                  "caption": "Khu vực Hair Styling hiện đại"
                },
                {
                  "url": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
                  "caption": "Tinh chất dưỡng da Organic"
                },
                {
                  "url": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
                  "caption": "Liệu pháp hương thơm Aromatherapy"
                },
                {
                  "url": "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
                  "caption": "Trang điểm & Tạo mẫu chuyên nghiệp"
                }
              ],
              "gap": 16,
              "borderRadius": 20,
              "rowHeight": 200,
              "backgroundColor": "#fdf2f8",
              "textColor": "#1e293b"
            },
            "childrenIds": []
          },
          "reviews_1": {
            "id": "reviews_1",
            "parentId": "root",
            "type": "TrustTestimonials",
            "props": {
              "sectionId": "reviews",
              "heading": "Khách Hàng Yêu Mến {{business.name}}",
              "reviews": [
                {
                  "name": "Chị Minh Anh — Khách hàng VIP",
                  "text": "Không gian thơm dịu nhẹ bước vào đã thấy thư thái. Liệu trình cổ vai gáy và chăm sóc da làm xong da căng bóng rõ rệt."
                },
                {
                  "name": "Chị Bảo Trân — Beauty Blogger",
                  "text": "Stylist tư vấn kiểu tóc rất hợp khuôn mặt, thuốc uốn nhuộm xịn không hề có mùi hắc và tóc cực kỳ mềm mượt."
                },
                {
                  "name": "Chị Thanh Thảo — Nhân viên ngân hàng",
                  "text": "Cuối tuần nào mình cũng đặt lịch qua hotline {{business.phone}}, nhân viên chu đáo và đúng giờ tuyệt đối."
                }
              ],
              "accentColor": "#db2777",
              "backgroundColor": "#ffffff",
              "textColor": "#1e293b",
              "cardBgColor": "#fdf2f8"
            },
            "childrenIds": []
          },
          "footer_1": {
            "id": "footer_1",
            "parentId": "root",
            "type": "FooterDefault",
            "props": {
              "copyright": "© 2026 {{business.name}} Spa & Salon — {{business.address}} | Đặt lịch: {{business.phone}}",
              "backgroundColor": "#1e1b4b",
              "textColor": "#fbcfe8"
            },
            "childrenIds": []
          }
        }
      }
    ]
  },
  {
    "id": "tpl-business-agency-modern",
    "name": "Doanh nghiệp & Agency Hiện đại",
    "description": "Bố cục chuẩn B2B Corporate trình bày giải pháp và hồ sơ năng lực.",
    "industry": "business",
    "theme_mode": "dark",
    "thumbnail_url": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    "is_system": true,
    "global_config": {
      "primaryColor": "#2563eb",
      "secondaryColor": "#0f172a",
      "fontFamily": "Inter",
      "themeMode": "dark",
      "introEffect": "fade-up"
    },
    "pages_json": [
      {
        "name": "Home",
        "slug": "/",
        "root_node_id": "root",
        "nodes_json": {
          "root": {
            "id": "root",
            "type": "Container",
            "parentId": null,
            "props": {
              "paddingY": 0,
              "paddingX": 0,
              "backgroundColor": "#0f172a",
              "maxWidth": "100%"
            },
            "childrenIds": [
              "nav_1",
              "hero_1",
              "stats_1",
              "features_1",
              "mosaic_1",
              "footer_1"
            ]
          },
          "nav_1": {
            "id": "nav_1",
            "parentId": "root",
            "type": "NavClassic",
            "props": {
              "logoUrl": "{{business.logo_url}}",
              "brandName": "{{business.name}}",
              "menuItems": [
                {
                  "label": "Trang chủ",
                  "href": "/"
                },
                {
                  "label": "Giải pháp",
                  "href": "#highlights"
                },
                {
                  "label": "Dự án tiêu biểu",
                  "href": "#gallery"
                },
                {
                  "label": "Liên hệ",
                  "href": "#contact"
                }
              ],
              "ctaLabel": "Tư vấn: {{business.phone}}",
              "ctaHref": "#contact",
              "backgroundColor": "#0f172a",
              "textColor": "#f8fafc",
              "accentColor": "#2563eb",
              "sticky": true
            },
            "childrenIds": []
          },
          "hero_1": {
            "id": "hero_1",
            "parentId": "root",
            "type": "HeroBanner",
            "props": {
              "title": "Kiến Tạo Chuyển Đổi Số & Tăng Trưởng Bền Vững Cùng {{business.name}}",
              "subtitle": "Đối tác chiến lược cung cấp giải pháp công nghệ, vận hành và thương hiệu B2B.",
              "backgroundImage": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
              "overlayOpacity": 68,
              "ctaText": "Nhận hồ sơ năng lực & Báo giá",
              "ctaUrl": "#highlights",
              "ctaColor": "#2563eb",
              "accentColor": "#2563eb",
              "textColor": "#ffffff",
              "align": "left",
              "paddingY": 124,
              "paddingX": 40
            },
            "childrenIds": []
          },
          "stats_1": {
            "id": "stats_1",
            "parentId": "root",
            "type": "HighlightStatsCounter",
            "props": {
              "stats": [
                {
                  "num": "10+ Năm",
                  "label": "Kinh Nghiệm Tư Vấn B2B"
                },
                {
                  "num": "380+",
                  "label": "Dự Án Triển Khai Thành Công"
                },
                {
                  "num": "98.5%",
                  "label": "Đối Tác Hài Lòng & Tái Ký"
                },
                {
                  "num": "24/7",
                  "label": "Đội Ngũ Chuyên Gia Hỗ Trợ"
                }
              ],
              "backgroundColor": "#1e293b",
              "accentColor": "#38bdf8",
              "textColor": "#f8fafc"
            },
            "childrenIds": []
          },
          "features_1": {
            "id": "features_1",
            "parentId": "root",
            "type": "HighlightFeatures3",
            "props": {
              "sectionId": "highlights",
              "heading": "Năng Lực Cốt Lõi Của {{business.name}}",
              "cards": [
                {
                  "title": "Tư Vấn Chiến Lược & Quy Trình",
                  "desc": "Phân tích dữ liệu chuyên sâu, thiết kế lộ trình tối ưu hóa hiệu suất vận hành cho doanh nghiệp."
                },
                {
                  "title": "Giải Pháp Công Nghệ Tùy Biến",
                  "desc": "Xây dựng nền tảng số tốc độ cao, bảo mật chuẩn quốc tế và dễ dàng mở rộng quy mô."
                },
                {
                  "title": "Đồng Hành Tăng Trưởng Dài Hạn",
                  "desc": "Cam kết KPI minh bạch, đào tạo chuyển giao và hỗ trợ kỹ thuật trực tiếp tận nơi."
                }
              ],
              "accentColor": "#38bdf8",
              "backgroundColor": "#0b1120",
              "textColor": "#f8fafc",
              "cardBgColor": "#1e293b"
            },
            "childrenIds": []
          },
          "mosaic_1": {
            "id": "mosaic_1",
            "parentId": "root",
            "type": "Mosaic5",
            "props": {
              "sectionId": "gallery",
              "heading": "Môi Trường Làm Việc & Dự Án Tiêu Biểu {{business.name}}",
              "subheading": "Nơi hội tụ đội ngũ chuyên gia sáng tạo, kỷ luật và tận tâm vì thành công của khách hàng.",
              "images": [
                {
                  "url": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
                  "caption": "Không gian làm việc sáng tạo tại trụ sở chính"
                },
                {
                  "url": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
                  "caption": "Họp hoạch định chiến lược cùng đối tác"
                },
                {
                  "url": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
                  "caption": "Workshop chuyển đổi số doanh nghiệp"
                },
                {
                  "url": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
                  "caption": "Đội ngũ chuyên gia tư vấn cấp cao"
                },
                {
                  "url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
                  "caption": "Tòa nhà văn phòng hiện đại trung tâm"
                }
              ],
              "gap": 16,
              "borderRadius": 16,
              "rowHeight": 210,
              "backgroundColor": "#0f172a",
              "textColor": "#f8fafc"
            },
            "childrenIds": []
          },
          "footer_1": {
            "id": "footer_1",
            "parentId": "root",
            "type": "FooterMultiColumn",
            "props": {
              "sectionId": "contact",
              "brandName": "{{business.name}}",
              "aboutText": "Đơn vị tiên phong cung cấp giải pháp doanh nghiệp, công nghệ và tư vấn tăng trưởng B2B.",
              "address": "{{business.address}}",
              "phone": "{{business.phone}}",
              "email": "{{business.email}}",
              "openHours": "Thứ 2 – Thứ 6: 08:30 – 18:00 | Thứ 7: 08:30 – 12:00",
              "copyright": "© 2026 {{business.name}} Corporation. All rights reserved.",
              "backgroundColor": "#020617",
              "accentColor": "#38bdf8"
            },
            "childrenIds": []
          }
        }
      }
    ]
  }
];
