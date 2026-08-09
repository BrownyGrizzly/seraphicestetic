"use client";

import React, { useState, useEffect } from 'react';

const BRAND_INFO = {
  shopeeLink: "https://shopee.vn/drug_store_solution",
  tiktokLink: "https://www.tiktok.com/@dsslab",
  bookingFormLink: "https://calendly.com/your-spa"
};

const HERO_SLIDES = [
  {
    id: 1,
    tagline: "Seraphic Estetic Lab",
    title: "Morning Glow Dewy Glow Serum",
    subtitle: "Giải pháp cấp ẩm sâu, làm sáng và phục hồi da sau trị liệu nhờ sự kết hợp của Tranexamic Acid, Niacinamide, Levan, Aquaxyl & Vitamin B5.",
    badges: ["3% Tranexamic Acid", "2% Levan", "Aquaxyl"],
    image: "/images/morning-glow-2.webp",
    ctaText: "Khám Phá Serum",
    ctaLink: "#products"
  },
  {
    id: 2,
    tagline: "Seraphic Estetic Lab",
    title: "Serum dưỡng sáng, mờ thâm, sạm, nám",
    subtitle: "Serum đặc trị tăng sắc tố nồng độ cao, tác động đa tầng vào quá trình hình thành melanin.",
    badges: ["Phenylethyl Resorcinol", "Kojic Dipalmitate 5%", "THDA 1%", "Tranexamic acid 1%", "Safflower Seed Oil Piperonyl Esters"],
    image: "/images/mela-nova-1.webp",
    ctaText: "Khám Phá Sản Phẩm",
    ctaLink: "#products"
  },
  {
    id: 3,
    tagline: "Seraphic Estetic Lab",
    title: "Serum dưỡng dành cho da mụn",
    subtitle: "Bộ đôi AHA (Glycolic 4% + Lactic 3.52%) làm sạch tế bào chết; Salicylic acid 0.49% thấm sâu vào lỗ chân lông làm tan bã nhờn; Zinc PCA 1% kiểm soát dầu.",
    badges: ["Glycolic Acid 4%", "Lactic Acid 3.52%", "Salicylic Acid 0.49%", "Zinc PCA 1%", "4-Terpineol"],
    image: "/images/spotless-glow-1.webp",
    ctaText: "Khám Phá Sản Phẩm",
    ctaLink: "#products"
  }
];

const PRODUCTS = [
  {
    id: "mg-serum-01",
    name: "Morning Glow Dewy Serum",
    category: "Serum Phục Hồi & Làm Sáng",
    status: "In Stock",
    price: "880.000đ",
    description: "Phức hợp dưỡng chất giúp da căng bóng, sáng mịn và củng cố hàng rào bảo vệ da.",
    activesSummary: ["Tranexamic Acid 3%", "Niacinamide 5%", "Levan", "Aquaxyl"],
    image: "/images/morning-glow-triple.webp",
    volume: "30ml / 1.01 fl. oz.",
    keyEffects: [
      {
        name: "Tranexamic Acid (3%)",
        role: "Làm sáng & Mờ thâm",
        description: "Làm sáng da hiệu quả, giúp giảm thâm, sạm và ngăn ngừa hình thành sắc tố melanin. Là thành phần lành tính, có thể sử dụng lâu dài."
      },
      {
        name: "Levan (2%)",
        role: "Dưỡng ẩm & Làm mềm da",
        description: "Levan là loại đường thực vật tự nhiên nổi bật với khả năng dưỡng ẩm sâu, tăng khả năng giữ nước và làm mềm da, từ đó mang lại làn da căng bóng, mịn màng và khoẻ mạnh."
      },
      {
        name: "Aquaxyl",
        role: "Cấp ẩm đa tầng",
        description: "Aquaxyl giúp tăng cường hàng rào giữ ẩm tự nhiên của da, giảm mất nước qua biểu bì, từ đó cải thiện độ ẩm, làm da mềm mại, mịn màng và căng bóng rõ rệt."
      }
    ],
    inciList: "Niacinamide 5%, Tranexamic acid 3%, Pentavitine, Aquaxyl, Levansaccharide.",
    faqs: [
      {
        q: "Morning Glow phù hợp với loại da nào?",
        a: "Morning Glow phù hợp với mọi loại da, đặc biệt là da nhạy cảm, da sau trị liệu (peel, laser, sau mụn) hoặc da khô, xỉn màu cần phục hồi và làm sáng."
      },
      {
        q: "Sản phẩm có gây kích ứng không?",
        a: "Công thức của Morning Glow được thiết kế lành tính, không chứa cồn, hương liệu và paraben, phù hợp cho cả làn da nhạy cảm."
      },
      {
        q: "Thành phần chính của Morning Glow là gì?",
        a: "Sản phẩm chứa các hoạt chất nổi bật như Tranexamic Acid 3%, Niacinamide 5%, Levan, Aquaxyl, Beautiferm Healerine, Vitamin B5, Sodium Hyaluronate, Allantoin, Betaine cùng một số chiết xuất thiên nhiên (cam thảo, tảo biển, trà xanh, cúc la mã,...) giúp phục hồi và làm sáng da."
      },
      {
        q: "Morning Glow có giúp làm sáng da không?",
        a: "Có. Nhờ sự kết hợp của Tranexamic Acid và Niacinamide, sản phẩm giúp hỗ trợ làm sáng da, cải thiện sắc tố và làm đều màu da hiệu quả."
      },
      {
        q: "Sản phẩm có thể dùng lâu dài không?",
        a: "Hoàn toàn có thể. Morning Glow sử dụng các thành phần hoạt tính an toàn, thích hợp để dùng liên tục trong quy trình dưỡng da hàng ngày."
      },
      {
        q: "Cách sử dụng Morning Glow như thế nào?",
        a: "Sau bước cleansing, lấy 2-3 giọt serum thoa đều lên mặt, vỗ nhẹ đến khi thẩm thấu. Dùng 2 lần mỗi ngày – sáng và tối."
      },
      {
        q: "Morning Glow có gây nhờn rít không?",
        a: "Không. Serum có kết cấu mỏng nhẹ, thấm nhanh, không gây bí da hay nhờn rít, phù hợp cả trong thời tiết nóng ẩm."
      },
      {
        q: "Bao lâu thì thấy hiệu quả?",
        a: "Tùy tình trạng da, bạn có thể thấy da ẩm mịn, dịu hơn sau vài ngày, và sáng, đều màu rõ rệt sau 2–4 tuần sử dụng đều đặn"
      }
    ]
  },
  {
    id: "melanova-serum-02",
    name: "Melanova Advanced Brightening Serum",
    category: "Serum Mờ Thâm Nám & Tăng Sắc Tố",
    status: "In Stock",
    price: "1.265.000đ",
    description: "Giải pháp chuyên sâu tác động trực tiếp vào chuỗi tổng hợp melanin, giúp làm mờ thâm nám và đồng đều màu da.",
    activesSummary: ["Tranexamic Acid", "Niacinamide", "Alpha Arbutin"],
    image: "/images/mela-nova-7.webp",
    volume: "30ml / 1.01 fl. oz.",
    keyEffects: [
      {
        name: "Melanin Inhibitor Complex",
        role: "Ức chế sắc tố",
        description: "Ngăn chặn sự di chuyển của sắc tố lên bề mặt da, làm nhạt màu các đốm nâu và thâm sạm lâu năm."
      },
      {
        name: "Brightening Actives",
        role: "Làm đều màu da",
        description: "Hỗ trợ cải thiện tông da toàn mặt, khôi phục độ rạng rỡ tự nhiên mà không gây bào mòn hay mỏng da."
      }
    ],
    inciList: "Phenylethyl Resorcinol, Safflower Seed Oil Piperonyl Esters, Kojic Dipalmitate 5%, THDA 1%, Tranexamic acid 1%, Lactic acid 3%.",
    faqs: [
      {
        q: "Melanova phù hợp cho tình trạng da nào?",
        a: "Melanova thích hợp cho làn da gặp vấn đề về thâm sau mụn, đốm nâu, tàn nhang hoặc da không đều màu do tiếp xúc với ánh nắng."
      },
      {
        q: "Có thể kết hợp Melanova cùng Morning Glow không?",
        a: "Có thể kết hợp tốt. Bạn có thể dùng Morning Glow vào buổi sáng để phục hồi & bảo vệ da, và Melanova vào buổi tối để tăng cường làm mờ thâm sạm."
      }
    ]
  },
  {
    id: "spotless-glow-serum-02",
    name: "Spotless Glow Acne Treatment Serum",
    category: "Serum Dưỡng Dành Cho Da Mụn",
    status: "In Stock",
    price: "880.000đ",
    description: "Serum dưỡng ẩm cho da mụn. Bộ đôi AHA (Glycolic 4% + Lactic 3.52%) làm sạch tế bào chết, thông thoáng lỗ chân lông và làm sáng da; Salicylic acid 0.49% thấm sâu vào lỗ chân lông làm tan bã nhờn, xử lý mụn ẩn; Zinc PCA 1% kiểm soát dầu, giảm viêm; 4-Terpineol (hoạt chất chính của tràm trà) kháng khuẩn tự nhiên, hỗ trợ giảm mụn viêm – mụn mủ. Da được làm khoẻ, giảm viêm đỏ và ít tái phát mụn hơn.",
    activesSummary: ["Tranexamic Acid", "Niacinamide", "Alpha Arbutin"],
    image: "/images/spotless-glow-3.webp",
    volume: "30ml / 1.01 fl. oz.",
    keyEffects: [
      {
        name: "Bộ đôi AHA (Glycolic 4% + Lactic 3.52%)",
        role: "Làm sạch tế bào chết & Thông thoáng lỗ chân lông",
        description: "Làm sạch tế bào chết, thông thoáng lỗ chân lông và làm sáng da."
      },
      {
        name: "Salicylic acid 0.49%",
        role: "Xử lý mụn ẩn",
        description: "Thấm sâu vào lỗ chân lông, làm tan bã nhờn và xử lý mụn ẩn."
      },
      {
        name: "Zinc PCA 1%",
        role: "Kiểm soát dầu",
        description: "Kiểm soát lượng dầu trên da, giúp giảm viêm và ngăn ngừa sự hình thành mụn."
      },
      {
        name: "4-Terpineol 0.12%",
        role: "Kháng khuẩn tự nhiên",
        description: "Kháng khuẩn tự nhiên, hỗ trợ giảm mụn viêm và mụn mủ."
      }
    ],
    inciList: "Glycolic acid 4%, Lactic acid 3.52%, Zinc PCA 1%, Salicylic acid 0.49%, 4-Terpineol 0.12%.",
    faqs: [
      {
        q: "Spotless Glow phù hợp cho tình trạng da nào?",
        a: "Spotless Glow thích hợp cho làn da gặp vấn đề về mụn, lỗ chân lông to, da dầu hoặc da bị viêm."
      },
      {
        q: "Có thể kết hợp Spotless Glow cùng Morning Glow không?",
        a: "Có thể kết hợp tốt. Bạn có thể dùng Morning Glow vào buổi sáng để phục hồi & bảo vệ da, và Spotless Glow vào buổi tối để tăng cường điều trị mụn."
      }
    ]
  }
];

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('effects'); // 'effects' | 'inci' | 'faq'

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProduct]);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setActiveTab('effects');
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-800 antialiased font-sans flex flex-col justify-between">
      
      <div>
        {/* 1. FLOATING HEADER */}
        <nav className="fixed top-0 left-0 right-0 z-40 border-b border-neutral-200/60 bg-[#FAF9F6]/80 backdrop-blur-md animate-fade-in">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex flex-col items-start text-left cursor-pointer group bg-transparent border-none p-0 focus:outline-none"
              type="button"
            >
              <div className="flex items-center text-sm tracking-[0.12em] text-neutral-800">
                <span className="font-serif font-semibold italic text-base tracking-normal mr-1 transition-colors group-hover:text-neutral-500">Seraphic</span>
                <span className="font-sans font-light tracking-[0.2em] text-xs text-neutral-400">ESTETIC</span>
              </div>
              <span className="text-[7px] uppercase tracking-[0.28em] text-neutral-400 font-medium mt-0.5">
                Less Skincare More Effective
              </span>
            </button>

            <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-neutral-500">
              <a href="#home" className="hover:text-neutral-900 transition-colors">Home</a>
              <a href="#products" className="hover:text-neutral-900 transition-colors">Sản phẩm</a>
              <a href="#about" className="hover:text-neutral-900 transition-colors">Về chúng tôi</a>
            </div>

            <div className="hidden md:block">
              <a 
                href={BRAND_INFO.bookingFormLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white bg-neutral-900 hover:bg-neutral-800 px-5 py-2.5 rounded-full transition-all shadow-sm"
              >
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <span>Contact Us Now</span>
              </a>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col justify-center items-end gap-1.5 w-6 h-6 bg-transparent border-none p-0 cursor-pointer"
              type="button"
            >
              <span className={`h-0.5 bg-neutral-800 transition-all ${mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
              <span className={`h-0.5 bg-neutral-800 transition-all ${mobileMenuOpen ? 'w-0 opacity-0' : 'w-4'}`} />
              <span className={`h-0.5 bg-neutral-800 transition-all ${mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`} />
            </button>
          </div>

          <div className={`md:hidden absolute top-20 left-0 right-0 bg-[#FAF9F6] border-b border-neutral-200 transition-all overflow-hidden ${mobileMenuOpen ? 'max-h-64 py-4' : 'max-h-0'}`}>
            <div className="flex flex-col px-6 gap-3 text-xs font-bold uppercase tracking-wider text-neutral-600">
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#products" onClick={() => setMobileMenuOpen(false)}>Sản phẩm</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>Về chúng tôi</a>
            </div>
          </div>
        </nav>

        {/* 2. HERO CAROUSEL */}
        <section id="home" className="pt-28 pb-12 px-4 sm:px-6 max-w-6xl mx-auto relative animate-fade-in">
          <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-200/80 bg-neutral-100 shadow-sm min-h-[460px] md:min-h-[500px] flex items-center">
            <div 
              className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {HERO_SLIDES.map((slide) => (
                <div 
                  key={slide.id}
                  className="w-full shrink-0 h-full grid grid-cols-1 md:grid-cols-12 items-center p-6 sm:p-10 md:p-12 min-h-[460px] md:min-h-[500px]"
                >
                  <div className="md:col-span-7 z-10">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-3 block">
                      {slide.tagline}
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-tight text-neutral-900 mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-sm sm:text-base text-neutral-500 font-light leading-relaxed max-w-lg mb-6">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {slide.badges.map((badge) => (
                        <span key={badge} className="text-[10px] sm:text-xs bg-white/80 border border-neutral-200 px-3 py-1 rounded-full text-neutral-600 font-medium shadow-2xs">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <a 
                      href={slide.ctaLink} 
                      className="inline-block text-xs font-bold px-6 py-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-colors shadow-sm"
                    >
                      {slide.ctaText} →
                    </a>
                  </div>
                  <div className="hidden md:block md:col-span-5 h-full relative group">
                    <div className="w-full h-72 md:h-80 rounded-2xl overflow-hidden border border-neutral-200/60 bg-neutral-200/50 relative">
                      <img 
                        src={slide.image} 
                        alt={slide.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide ? 'w-8 bg-neutral-900' : 'w-2 bg-neutral-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. PRODUCT CATALOG SECTION */}
        <section id="products" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-neutral-200/60 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold block mb-1">
                Formulation Catalog
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-900">
                Danh Sách <span className="font-semibold">Sản Phẩm</span>
              </h2>
            </div>
            <p className="text-xs text-neutral-400 mt-2 md:mt-0 font-mono">
              // High-Performance Active Formulas
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {PRODUCTS.map((product) => {
              const isComingSoon = product.status === "Coming Soon";
              return (
                <div 
                  key={product.id}
                  className="group bg-white border border-neutral-200/80 rounded-2xl p-6 flex flex-col justify-between hover:border-neutral-300 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {/* Clickable Image Frame */}
                    <div 
                      onClick={() => openProductModal(product)}
                      className="w-full aspect-[4/3] mb-6 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200/60 relative cursor-pointer"
                    >
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-mono text-neutral-700 border border-neutral-200 shadow-2xs">
                        🔍 Quick View
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded">
                        {product.category}
                      </span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        isComingSoon ? 'bg-amber-50 text-amber-700 border border-amber-200/60' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                      }`}>
                        {product.status}
                      </span>
                    </div>

                    <h3 
                      onClick={() => openProductModal(product)}
                      className="text-lg font-semibold text-neutral-900 mb-1 cursor-pointer hover:text-neutral-600 transition-colors"
                    >
                      {product.name}
                    </h3>
                    <span className="text-xs font-mono font-bold text-neutral-700 block mb-3">{product.price}</span>
                    <p className="text-xs text-neutral-500 font-light leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Actives Badges */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-1.5">
                        {product.activesSummary.map((active) => (
                          <span key={active} className="text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-0.5 rounded-md font-mono">
                            {active}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-dashed border-neutral-200 mt-auto flex flex-col gap-2">
                    <button
                      onClick={() => openProductModal(product)}
                      className="w-full text-center bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium py-2.5 rounded-xl transition-colors font-mono"
                    >
                      Chi tiết & Thành phần công thức →
                    </button>

                    {!isComingSoon && (
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        <a 
                          href={BRAND_INFO.shopeeLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-center bg-[#EE4D2D] text-white text-xs font-bold py-2 rounded-xl hover:opacity-90 transition-opacity"
                        >
                          Shopee
                        </a>
                        <a 
                          href={BRAND_INFO.tiktokLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-center bg-neutral-900 text-white text-xs font-bold py-2 rounded-xl hover:opacity-90 transition-opacity"
                        >
                          TikTok
                        </a>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* 4. ABOUT US / LAB PHILOSOPHY SECTION */}
        <section id="about" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-neutral-200/60 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                Our Philosophy
              </span>
              <h2 className="text-3xl font-light text-neutral-900 leading-tight mb-6">
                Skincare Tối Giản. <br />
                <span className="font-serif italic font-semibold">Hiệu Quả Tối Đa.</span>
              </h2>
              <div className="space-y-4 text-xs text-neutral-600 leading-relaxed font-light">
                <p>
                  Seraphic Estetic hướng đến sự 'thực chất' và 'thực dụng', các sản phẩm mà chúng tôi nghiên cứu không chạy theo số lượng hay trào lưu mà để tập trung xử lý các vấn đề da thực tết. Sứ mệnh của chúng tôi là tối giản hóa chu trình chăm sóc da — skincare ít hơn nhưng hiệu quả hơn.
                </p>
                <p>
                  Mỗi sản phẩm đều được tôi trực tiếp tham gia nghiên cứu, chứa hàm lượng hoạt chất cao, đủ sức thay thế nhiều bước skincare phức tạp. Với chúng tôi, R&D không phải công việc, mà là niềm vui và cam kết dài lâu với làn da người dùng.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 bg-neutral-100 border border-neutral-200/80 rounded-2xl p-8 md:p-10">
              <h3 className="text-xs uppercase font-mono font-bold tracking-widest text-neutral-400 mb-6">
                // Lab Process Standard
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <span className="font-mono text-xs font-bold text-neutral-400">01</span>
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900 mb-1">Kiểm Soát Nồng Độ Hoạt Chất</h4>
                    <p className="text-xs text-neutral-500 font-light">Mọi thành phần active đều được đưa vào ở nồng độ tối ưu, đảm bảo tác dụng mà không vượt quá ngưỡng kích ứng.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="font-mono text-xs font-bold text-neutral-400">02</span>
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900 mb-1">Kiểm Tra Độ Phù Hợp Môi Trường</h4>
                    <p className="text-xs text-neutral-500 font-light">Thử nghiệm độ ổn định và khả năng tương thích của hệ dung môi với điều kiện khí hậu nhiệt đới ẩm.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 5. FOOTER */}
      <footer className="w-full border-t border-neutral-200/80 bg-white/50 py-10 px-4 sm:px-6 mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-neutral-900">Công ty TNHH Hoà Anh</h4>
            <p className="text-xs text-neutral-500 font-mono">
              Số CBMP: <span className="text-neutral-700">23359/25/CBMP-HN</span>
            </p>
            <p className="text-xs text-neutral-500">
              17 ngõ 19, Vương Thừa Vũ, Thanh Xuân, Hà Nội
            </p>
          </div>
          <div className="text-xs text-neutral-400 font-light">
            © {new Date().getFullYear()} Seraphic Estetic Lab. All rights reserved.
          </div>
        </div>
      </footer>

      {/* 6. MULTI-TAB PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            onClick={closeModal}
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Container */}
          <div className="relative bg-[#FAF9F6] border border-neutral-200 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden z-10 animate-fade-in">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between bg-white">
              <div>
                <h3 className="text-lg font-bold text-neutral-900">{selectedProduct.name}</h3>
              </div>
              <button 
                onClick={closeModal}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold text-sm transition-colors"
                type="button"
              >
                ✕
              </button>
            </div>

            {/* Modal Body with Scroll */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              {/* Product Brief Header */}
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-full sm:w-40 aspect-square shrink-0 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200/80">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <div>
                  <span className="text-sm font-mono font-bold text-neutral-800 block mb-1">
                    {selectedProduct.price} <span className="text-xs font-normal text-neutral-400">({selectedProduct.volume})</span>
                  </span>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed mb-4">
                    {selectedProduct.description}
                  </p>
                  
                  {/* Purchase CTA inside modal */}
                  {selectedProduct.status !== "Coming Soon" && (
                    <div className="flex gap-3">
                      <a 
                        href={BRAND_INFO.shopeeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold px-4 py-2 bg-[#EE4D2D] text-white rounded-lg hover:opacity-90"
                      >
                        Mua trên Shopee
                      </a>
                      <a 
                        href={BRAND_INFO.tiktokLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold px-4 py-2 bg-neutral-900 text-white rounded-lg hover:opacity-90"
                      >
                        TikTok Shop
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b border-neutral-200 flex gap-2">
                <button
                  onClick={() => setActiveTab('effects')}
                  className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all px-1 cursor-pointer ${
                    activeTab === 'effects' 
                      ? 'border-neutral-900 text-neutral-900' 
                      : 'border-transparent text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Hoạt chất chính
                </button>
                <button
                  onClick={() => setActiveTab('inci')}
                  className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all px-1 cursor-pointer ${
                    activeTab === 'inci' 
                      ? 'border-neutral-900 text-neutral-900' 
                      : 'border-transparent text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Thành phần INCI
                </button>
                <button
                  onClick={() => setActiveTab('faq')}
                  className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all px-1 cursor-pointer ${
                    activeTab === 'faq' 
                      ? 'border-neutral-900 text-neutral-900' 
                      : 'border-transparent text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  Hỏi Đáp (FAQ)
                </button>
              </div>

              {/* Tab Content 1: Key Ingredients & Effects */}
              {activeTab === 'effects' && (
                <div className="space-y-4 animate-fade-in">
                  {selectedProduct.keyEffects.map((effect, idx) => (
                    <div key={idx} className="bg-white border border-neutral-200/80 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-xs font-bold text-neutral-900">{effect.name}</h4>
                        <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                          {effect.role}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 font-light leading-relaxed">
                        {effect.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab Content 2: Full INCI List */}
              {activeTab === 'inci' && (
                <div className="bg-white border border-neutral-200/80 p-5 rounded-xl animate-fade-in space-y-3">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-400 block">
                    Full INCI Formula List:
                  </span>
                  <p className="text-xs font-mono text-neutral-600 leading-relaxed break-words bg-neutral-50 p-3 rounded-lg border border-neutral-200/60">
                    {selectedProduct.inciList}
                  </p>
                  <p className="text-[10px] text-neutral-400 italic font-light">
                    * Mọi công thức đều tuân thủ độ pH tối ưu cho làn da và không chứa cồn khô, hương liệu nhân tạo gây kích ứng.
                  </p>
                </div>
              )}

              {/* Tab Content 3: FAQ */}
              {activeTab === 'faq' && (
                <div className="space-y-3 animate-fade-in">
                  {selectedProduct.faqs.map((faq, idx) => (
                    <div key={idx} className="bg-white border border-neutral-200/80 p-4 rounded-xl">
                      <h4 className="text-xs font-bold text-neutral-800 mb-1">Q: {faq.q}</h4>
                      <p className="text-xs text-neutral-500 font-light leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between">
              <span className="text-[10px] font-mono text-neutral-400">
                Seraphic Estetic Lab Standard
              </span>
              <button 
                onClick={closeModal}
                className="text-xs font-bold text-neutral-700 hover:text-neutral-900 px-4 py-2"
              >
                Đóng
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}