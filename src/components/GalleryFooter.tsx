import { ArrowUpRight, Inbox } from 'lucide-react';

interface GalleryFooterProps {
  savedRequestsCount: number;
  onOpenConsultation: () => void;
  onOpenSavedRequests: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function GalleryFooter({
  savedRequestsCount,
  onOpenConsultation,
  onOpenSavedRequests,
  onJumpToSection,
}: GalleryFooterProps) {
  const processSteps = [
    {
      num: '01',
      title: 'Chọn cấu trúc mẫu phù hợp ngành',
      desc: 'Trải nghiệm bản Demo thực tế trên máy tính và điện thoại để chốt phong cách bố cục, tính năng cần có.',
    },
    {
      num: '02',
      title: 'Tùy biến thương hiệu & nội dung riêng',
      desc: 'Điều chỉnh màu sắc, kiểu chữ, hình ảnh, danh mục sản phẩm/dịch vụ và tối ưu cấu trúc SEO theo doanh nghiệp.',
    },
    {
      num: '03',
      title: 'Kiểm thử đa thiết bị & bàn giao vận hành',
      desc: 'Tối ưu tốc độ tải trang, hướng dẫn quản trị nội dung và đồng hành bảo trì kỹ thuật dài hạn.',
    },
  ];

  return (
    <>
      {/* Process Section */}
      <section
        id="process-section"
        className="py-16 lg:py-20 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-blue-700 mb-2">Quy trình triển khai</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              Từ mẫu giao diện chuẩn đến website hoàn chỉnh của riêng doanh nghiệp bạn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step) => (
              <div key={step.num} className="pt-5 border-t border-slate-200">
                <span className="font-mono-code text-sm font-semibold text-blue-700 tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-950 mt-2">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Conversion Section */}
      <section
        id="contact-section"
        className="py-16 bg-slate-950 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400 mb-2">
              Tư vấn thiết kế website theo yêu cầu
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Cần tùy chỉnh một trong 45 mẫu hoặc thiết kế riêng cho thương hiệu của bạn?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Gửi thông tin dự án để nhận bản đề xuất cấu trúc trang, thời gian hoàn thiện và báo
              giá minh bạch trong vòng 24 giờ làm việc.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
            >
              <span>Gửi yêu cầu thiết kế</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {savedRequestsCount > 0 && (
              <button
                type="button"
                onClick={onOpenSavedRequests}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
              >
                <Inbox className="w-4 h-4" aria-hidden="true" />
                <span>Yêu cầu đã gửi ({savedRequestsCount})</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Studio Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-slate-600">
          <div>
            <p className="font-display text-base font-bold text-slate-950">Anubis Web Studio</p>
            <p className="text-xs text-slate-500 mt-1">
              Thiết kế Website Đa Ngành Nghề · Thư viện 45 mẫu cho 15 lĩnh vực kinh doanh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => onJumpToSection('categories-section')}
              className="hover:text-slate-950 cursor-pointer"
            >
              15 Danh mục
            </button>
            <button
              type="button"
              onClick={() => onJumpToSection('templates-section')}
              className="hover:text-slate-950 cursor-pointer"
            >
              45 Mẫu website
            </button>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hover:text-slate-950 cursor-pointer"
            >
              Đặt thiết kế
            </button>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 Anubis Web Studio. Dữ liệu thư viện mẫu cấu hình tĩnh, sẵn sàng kết nối CRM/Backend.
          </p>
        </div>
      </footer>
    </>
  );
}
