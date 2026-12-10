import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { DemoItem, TemplateConfig } from '../../types/template';
import { ResilientImage } from '../ResilientImage';

interface DemoInteractiveModuleProps {
  template: TemplateConfig;
  headingFontClass: string;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}₫`;
}

export function DemoInteractiveModule({
  template,
  headingFontClass,
  activeCategory,
  onCategoryChange,
}: DemoInteractiveModuleProps) {
  const { demoConfig } = template;
  const { theme, interactiveModule } = demoConfig;

  // Shared filtered items
  const filteredItems =
    activeCategory === 'Tất cả'
      ? demoConfig.items
      : demoConfig.items.filter((item) => item.category === activeCategory);

  // E-commerce Cart State
  const [cart, setCart] = useState<{ item: DemoItem; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Booking / Reservation / Quote Form State
  const [selectedItem, setSelectedItem] = useState<DemoItem>(demoConfig.items[0]);
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-12-18');
  const [bookingSlot, setBookingSlot] = useState('19:00');
  const [guestCount, setGuestCount] = useState(2);
  const [nightsCount, setNightsCount] = useState(2);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [expandedItemId, setExpandedItemId] = useState<string>(demoConfig.items[0]?.id ?? '');
  const [lightboxItem, setLightboxItem] = useState<DemoItem | null>(null);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);

  const addToCart = (item: DemoItem) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => (c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartTotal = cart.reduce(
    (sum, entry) => sum + (entry.item.numericPrice ?? 0) * entry.qty,
    0
  );
  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingContact.trim()) {
      setConfirmationMsg('Vui lòng nhập họ tên và số điện thoại/email để xác nhận trong bản Demo.');
      return;
    }
    setConfirmationMsg(
      `Đã ghi nhận yêu cầu Demo cho "${selectedItem?.title}" — Khách hàng: ${bookingName.trim()} (${bookingDate}, ${bookingSlot}).`
    );
    setBookingName('');
    setBookingContact('');
  };

  return (
    <section
      id="demo-interactive-section"
      className="py-14 lg:py-20 border-b"
      style={{ borderColor: theme.border }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Module Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div className="max-w-2xl">
            <h2 className={`${headingFontClass} text-2xl sm:text-3xl font-bold tracking-tight`}>
              {demoConfig.moduleHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base" style={{ color: theme.textMuted }}>
              {demoConfig.moduleSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {demoConfig.moduleCategories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
                  style={{
                    backgroundColor: isSelected ? theme.accent : theme.surface,
                    color: isSelected ? theme.accentText : theme.text,
                    borderColor: isSelected ? theme.accent : theme.border,
                  }}
                >
                  {cat}
                </button>
              );
            })}

            {interactiveModule === 'ecommerce-catalog' && (
              <button
                type="button"
                onClick={() => setCartOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer min-h-[38px]"
                style={{
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                  color: theme.text,
                }}
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Giỏ hàng ({cartCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* 1. E-COMMERCE CATALOG + WORKING CART */}
        {interactiveModule === 'ecommerce-catalog' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => {
                const framing = [
                  'object-center scale-100',
                  'object-left-top scale-115',
                  'object-right-bottom scale-115',
                  'object-left-bottom scale-110',
                  'object-right-top scale-110',
                  'object-center scale-120',
                ];
                return (
                <article
                  key={item.id}
                  className="rounded-xl border overflow-hidden flex flex-col justify-between"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <div>
                    <div className="h-44 overflow-hidden border-b" style={{ borderColor: theme.border }}>
                      <ResilientImage
                        mediaKey={template.thumbnail}
                        alt={item.title}
                        className={`w-full h-full object-cover transition-transform duration-300 ${framing[idx % framing.length]}`}
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                        {item.category} · {item.subtitle}
                      </p>
                      <h3 className="text-base font-bold mt-1.5 leading-snug">{item.title}</h3>
                      <p className="text-sm mt-2 leading-relaxed" style={{ color: theme.textMuted }}>
                        {item.description}
                      </p>
                      <p className="text-xs mt-2.5 font-medium" style={{ color: theme.textMuted }}>
                        {item.meta}
                      </p>
                    </div>
                  </div>
                  <div
                    className="px-5 py-4 border-t flex items-center justify-between gap-3"
                    style={{ borderColor: theme.border }}
                  >
                    <span className="font-mono-code text-base font-bold tabular-nums" style={{ color: theme.accent }}>
                      {item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap min-h-[38px]"
                      style={{ backgroundColor: theme.accent, color: theme.accentText }}
                    >
                      Thêm vào giỏ
                    </button>
                  </div>
                </article>
                );
              })}
            </div>

            {cartOpen && (
              <div
                className="rounded-xl border p-5 sm:p-6"
                style={{ backgroundColor: theme.surface, borderColor: theme.accent }}
                role="region"
                aria-label="Giỏ hàng Demo"
              >
                <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: theme.border }}>
                  <h3 className="font-bold text-base">
                    Giỏ hàng tạm tính ({cartCount} sản phẩm)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    aria-label="Đóng giỏ hàng"
                    className="p-1.5 rounded cursor-pointer"
                    style={{ color: theme.textMuted }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {cart.length === 0 ? (
                  <p className="py-6 text-sm text-center" style={{ color: theme.textMuted }}>
                    Giỏ hàng đang trống. Nhấn “Thêm vào giỏ” ở sản phẩm phía trên để trải nghiệm.
                  </p>
                ) : (
                  <div className="divide-y" style={{ borderColor: theme.border }}>
                    {cart.map(({ item, qty }) => (
                      <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{item.title}</p>
                          <p className="text-xs font-mono-code tabular-nums" style={{ color: theme.textMuted }}>
                            {item.price}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label={`Giảm số lượng ${item.title}`}
                            className="p-1.5 rounded border cursor-pointer"
                            style={{ borderColor: theme.border }}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-mono-code tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label={`Tăng số lượng ${item.title}`}
                            className="p-1.5 rounded border cursor-pointer"
                            style={{ borderColor: theme.border }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs" style={{ color: theme.textMuted }}>
                          Tổng thanh toán dự kiến
                        </span>
                        <p className="font-mono-code text-xl font-bold tabular-nums" style={{ color: theme.accent }}>
                          {formatVnd(cartTotal)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOrderPlaced(true);
                          setCart([]);
                        }}
                        className="px-5 py-2.5 text-sm font-semibold rounded-lg cursor-pointer min-h-[42px]"
                        style={{ backgroundColor: theme.accent, color: theme.accentText }}
                      >
                        Đặt hàng thử nghiệm
                      </button>
                    </div>
                  </div>
                )}
                {orderPlaced && (
                  <p className="mt-3 text-sm font-medium" style={{ color: theme.accent }}>
                    Đơn hàng thử nghiệm đã được xác nhận trong giao diện Demo.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2. MENU & RESERVATION OR SERVICE BOOKING OR ENTERPRISE ADVISOR */}
        {(interactiveModule === 'menu-reservation' ||
          interactiveModule === 'service-booking' ||
          interactiveModule === 'enterprise-advisor') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {filteredItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedItem(item);
                      setConfirmationMsg(null);
                    }}
                    className="w-full text-left p-5 rounded-xl border transition-colors cursor-pointer block"
                    style={{
                      backgroundColor: isSelected ? theme.surfaceAlt : theme.surface,
                      borderColor: isSelected ? theme.accent : theme.border,
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                          {item.category} · {item.subtitle}
                        </p>
                        <h3 className="text-base font-bold mt-1">{item.title}</h3>
                      </div>
                      {item.price && (
                        <span
                          className="font-mono-code text-sm font-bold shrink-0 tabular-nums"
                          style={{ color: theme.accent }}
                        >
                          {item.price}
                        </span>
                      )}
                    </div>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: theme.textMuted }}>
                      {item.description}
                    </p>
                    <p className="text-xs mt-2.5 font-medium" style={{ color: theme.text }}>
                      {item.meta}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Booking / Consultation Panel */}
            <form
              onSubmit={handleActionSubmit}
              className="lg:col-span-5 rounded-xl border p-6 space-y-4"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div>
                <p className="text-xs font-medium" style={{ color: theme.accent }}>
                  {interactiveModule === 'menu-reservation'
                    ? 'Đặt bàn trực tuyến'
                    : interactiveModule === 'service-booking'
                    ? 'Đặt lịch hẹn dịch vụ'
                    : 'Gửi yêu cầu tư vấn giải pháp'}
                </p>
                <h3 className="text-lg font-bold mt-1">{selectedItem?.title}</h3>
                {selectedItem?.price && (
                  <p className="text-sm font-mono-code mt-0.5 tabular-nums" style={{ color: theme.textMuted }}>
                    Mức giá tham khảo: {selectedItem.price}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                    Ngày hẹn
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border min-h-[42px]"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                    Khung giờ
                  </label>
                  <select
                    value={bookingSlot}
                    onChange={(e) => setBookingSlot(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border min-h-[42px]"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                  >
                    <option value="09:30">09:30</option>
                    <option value="14:00">14:00</option>
                    <option value="17:30">17:30</option>
                    <option value="19:00">19:00</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                  Họ tên của bạn
                </label>
                <input
                  type="text"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                  style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                  Số điện thoại hoặc Email
                </label>
                <input
                  type="text"
                  value={bookingContact}
                  onChange={(e) => setBookingContact(e.target.value)}
                  placeholder="0901 234 567"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                  style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                Xác nhận lịch hẹn
              </button>

              {confirmationMsg && (
                <p
                  className="text-xs leading-relaxed p-3 rounded-lg border"
                  style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border, color: theme.text }}
                >
                  {confirmationMsg}
                </p>
              )}
            </form>
          </div>
        )}

        {/* 3. PROPERTY EXPLORER (REAL ESTATE) */}
        {interactiveModule === 'property-explorer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border overflow-hidden flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: isSelected ? theme.accent : theme.border,
                    }}
                  >
                    <div>
                      <div className="h-44 overflow-hidden border-b" style={{ borderColor: theme.border }}>
                        <ResilientImage
                          mediaKey={template.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-medium" style={{ color: theme.accent }}>
                          {item.category} · {item.subtitle}
                        </p>
                        <h3 className="text-base font-bold mt-1 leading-snug">{item.title}</h3>
                        <p className="text-xs font-mono-code mt-2 tabular-nums" style={{ color: theme.textMuted }}>
                          {item.meta}
                        </p>
                        <p className="text-sm mt-2 leading-relaxed" style={{ color: theme.textMuted }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div
                      className="px-5 py-3.5 border-t flex items-center justify-between"
                      style={{ borderColor: theme.border }}
                    >
                      <span className="font-mono-code text-base font-bold tabular-nums" style={{ color: theme.accent }}>
                        {item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedItem(item);
                          setConfirmationMsg(null);
                        }}
                        className="text-xs font-semibold underline underline-offset-4 cursor-pointer"
                      >
                        Đặt lịch xem
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <form
              onSubmit={handleActionSubmit}
              className="lg:col-span-4 rounded-xl border p-6 space-y-4"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <p className="text-xs font-medium" style={{ color: theme.accent }}>
                Đăng ký tham quan thực tế
              </p>
              <h3 className="text-base font-bold">{selectedItem?.title}</h3>
              <p className="text-sm font-mono-code font-semibold tabular-nums" style={{ color: theme.accent }}>
                {selectedItem?.price}
              </p>
              <input
                type="text"
                value={bookingName}
                onChange={(e) => setBookingName(e.target.value)}
                placeholder="Họ tên khách hàng"
                className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
              />
              <input
                type="text"
                value={bookingContact}
                onChange={(e) => setBookingContact(e.target.value)}
                placeholder="Số điện thoại nhận hồ sơ mặt bằng"
                className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
              />
              <button
                type="submit"
                className="w-full py-3 text-sm font-semibold rounded-lg cursor-pointer min-h-[44px]"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                Nhận tài liệu & Hẹn xem
              </button>
              {confirmationMsg && (
                <p className="text-xs p-3 rounded-lg border" style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}>
                  {confirmationMsg}
                </p>
              )}
            </form>
          </div>
        )}

        {/* 4. CLASS SCHEDULE & MEMBERSHIP (FITNESS / YOGA / SPORTS) */}
        {interactiveModule === 'class-schedule' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border p-5 flex flex-col justify-between gap-4"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium" style={{ color: theme.accent }}>
                      <span>{item.category}</span>
                      <span>{item.price}</span>
                    </div>
                    <h3 className="text-lg font-bold mt-2">{item.title}</h3>
                    <p className="text-xs mt-1 font-medium" style={{ color: theme.textMuted }}>
                      {item.subtitle}
                    </p>
                    <p className="text-sm mt-3 leading-relaxed" style={{ color: theme.textMuted }}>
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: theme.border }}>
                    <span className="text-xs" style={{ color: theme.textMuted }}>
                      {item.meta}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedItem(item);
                        setConfirmationMsg(`Đã giữ suất tập thử lớp "${item.title}" trong giao diện Demo.`);
                      }}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                      style={{ backgroundColor: theme.accent, color: theme.accentText }}
                    >
                      Giữ chỗ
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Monthly / Annual Membership Calculator */}
            <div
              className="rounded-xl border p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
            >
              <div>
                <p className="text-xs font-medium" style={{ color: theme.accent }}>
                  Gói hội viên linh hoạt · Tiết kiệm 20% khi chọn gói Năm
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono-code text-2xl sm:text-3xl font-bold tabular-nums">
                    {formatVnd(
                      Math.round(
                        (demoConfig.items[0]?.numericPrice ?? 1500000) *
                          (billingCycle === 'annual' ? 0.8 : 1)
                      )
                    )}
                  </span>
                  <span className="text-sm" style={{ color: theme.textMuted }}>
                    / tháng
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-1 rounded-lg border self-start md:self-auto" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className="px-4 py-2 text-xs font-semibold rounded-md cursor-pointer"
                  style={{
                    backgroundColor: billingCycle === 'monthly' ? theme.accent : 'transparent',
                    color: billingCycle === 'monthly' ? theme.accentText : theme.text,
                  }}
                >
                  Theo tháng
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className="px-4 py-2 text-xs font-semibold rounded-md cursor-pointer"
                  style={{
                    backgroundColor: billingCycle === 'annual' ? theme.accent : 'transparent',
                    color: billingCycle === 'annual' ? theme.accentText : theme.text,
                  }}
                >
                  Theo năm (-20%)
                </button>
              </div>
            </div>

            {confirmationMsg && (
              <p className="text-sm font-medium p-4 rounded-xl border" style={{ backgroundColor: theme.surface, borderColor: theme.accent }}>
                {confirmationMsg}
              </p>
            )}
          </div>
        )}

        {/* 5. HOSPITALITY & TOUR BOOKING CALCULATOR */}
        {interactiveModule === 'hospitality-booking' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              {filteredItems.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: isSelected ? theme.accent : theme.border,
                    }}
                  >
                    <div className="sm:col-span-5 h-48 sm:h-auto">
                      <ResilientImage
                        mediaKey={template.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium" style={{ color: theme.accent }}>
                          {item.category} · {item.subtitle}
                        </p>
                        <h3 className="text-lg font-bold mt-1">{item.title}</h3>
                        <p className="text-sm mt-2 leading-relaxed" style={{ color: theme.textMuted }}>
                          {item.description}
                        </p>
                        <p className="text-xs mt-2 font-medium" style={{ color: theme.textMuted }}>
                          {item.meta}
                        </p>
                      </div>
                      <div className="pt-3 border-t flex items-center justify-between gap-3" style={{ borderColor: theme.border }}>
                        <span className="font-mono-code text-base font-bold tabular-nums" style={{ color: theme.accent }}>
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedItem(item);
                            setConfirmationMsg(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer"
                          style={{ backgroundColor: theme.accent, color: theme.accentText }}
                        >
                          {isSelected ? 'Đang chọn' : 'Chọn tính giá'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <form
              onSubmit={handleActionSubmit}
              className="lg:col-span-4 rounded-xl border p-6 space-y-4"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div className="flex items-center gap-2 text-xs font-medium" style={{ color: theme.accent }}>
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Ước tính chi phí đặt trực tiếp</span>
              </div>
              <h3 className="text-base font-bold">{selectedItem?.title}</h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                    {template.category === 'travel-tourism' ? 'Số khách' : 'Số đêm nghỉ'}
                  </label>
                  <div className="flex items-center justify-between border rounded-lg px-2 py-1.5" style={{ borderColor: theme.border }}>
                    <button
                      type="button"
                      onClick={() => setNightsCount((n) => Math.max(1, n - 1))}
                      className="p-1 cursor-pointer"
                      aria-label="Giảm số lượng"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-code text-sm font-bold tabular-nums">{nightsCount}</span>
                    <button
                      type="button"
                      onClick={() => setNightsCount((n) => Math.min(14, n + 1))}
                      className="p-1 cursor-pointer"
                      aria-label="Tăng số lượng"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs mb-1" style={{ color: theme.textMuted }}>
                    Số người lớn
                  </label>
                  <div className="flex items-center justify-between border rounded-lg px-2 py-1.5" style={{ borderColor: theme.border }}>
                    <button
                      type="button"
                      onClick={() => setGuestCount((g) => Math.max(1, g - 1))}
                      className="p-1 cursor-pointer"
                      aria-label="Giảm số khách"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-code text-sm font-bold tabular-nums">{guestCount}</span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((g) => Math.min(12, g + 1))}
                      className="p-1 cursor-pointer"
                      aria-label="Tăng số khách"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg" style={{ backgroundColor: theme.surfaceAlt }}>
                <span className="text-xs" style={{ color: theme.textMuted }}>
                  Tổng ước tính ({nightsCount}{' '}
                  {template.category === 'travel-tourism' ? 'suất' : 'đêm'})
                </span>
                <p className="font-mono-code text-xl font-bold mt-0.5 tabular-nums" style={{ color: theme.accent }}>
                  {formatVnd((selectedItem?.numericPrice ?? 2500000) * nightsCount)}
                </p>
              </div>

              <input
                type="text"
                value={bookingName}
                onChange={(e) => setBookingName(e.target.value)}
                placeholder="Họ tên người đặt"
                className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
              />
              <input
                type="text"
                value={bookingContact}
                onChange={(e) => setBookingContact(e.target.value)}
                placeholder="Số điện thoại xác nhận"
                className="w-full px-3.5 py-2 text-sm rounded-lg border min-h-[42px]"
                style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
              />
              <button
                type="submit"
                className="w-full py-3 text-sm font-semibold rounded-lg cursor-pointer min-h-[44px]"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                Gửi giữ chỗ trực tiếp
              </button>
              {confirmationMsg && (
                <p className="text-xs p-3 rounded-lg border" style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}>
                  {confirmationMsg}
                </p>
              )}
            </form>
          </div>
        )}

        {/* 6. COURSE CURRICULUM / TRAVEL GUIDE ACCORDION */}
        {interactiveModule === 'course-curriculum' && (
          <div className="space-y-4">
            {filteredItems.map((item) => {
              const isOpen = expandedItemId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border overflow-hidden"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedItemId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-medium" style={{ color: theme.accent }}>
                        {item.category} · {item.subtitle}
                      </p>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="text-sm" style={{ color: theme.textMuted }}>
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {item.price && (
                        <span className="hidden sm:inline font-mono-code text-sm font-bold tabular-nums" style={{ color: theme.accent }}>
                          {item.price}
                        </span>
                      )}
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      className="px-5 sm:px-6 pb-6 pt-4 border-t space-y-3"
                      style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: theme.textMuted }}>
                        Nội dung chi tiết · {item.meta}
                      </p>
                      <ul className="space-y-2">
                        {(item.specs ?? [item.description]).map((spec) => (
                          <li key={spec} className="flex items-start gap-2.5 text-sm">
                            <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accent }} />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* 7. PORTFOLIO / ARCHITECTURE / CONSTRUCTION SHOWCASE WITH LIGHTBOX */}
        {interactiveModule === 'portfolio-showcase' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border overflow-hidden flex flex-col justify-between"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <div>
                    <div className="h-52 overflow-hidden border-b" style={{ borderColor: theme.border }}>
                      <ResilientImage
                        mediaKey={template.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium" style={{ color: theme.accent }}>
                        {item.category}
                      </p>
                      <h3 className="text-base font-bold mt-1.5 leading-snug">{item.title}</h3>
                      <p className="text-xs mt-1 font-mono-code" style={{ color: theme.textMuted }}>
                        {item.subtitle}
                      </p>
                      <p className="text-sm mt-2.5 leading-relaxed" style={{ color: theme.textMuted }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div
                    className="px-5 py-3.5 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: theme.border }}
                  >
                    <span className="text-xs font-semibold truncate">{item.price}</span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="text-xs font-semibold underline underline-offset-4 shrink-0 cursor-pointer"
                      style={{ color: theme.accent }}
                    >
                      Xem hồ sơ
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {lightboxItem && (
              <div
                className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label={lightboxItem.title}
              >
                <div
                  className="max-w-2xl w-full rounded-xl border overflow-hidden"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}
                >
                  <div className="relative h-64">
                    <ResilientImage
                      mediaKey={template.thumbnail}
                      alt={lightboxItem.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(null)}
                      aria-label="Đóng cửa sổ chi tiết"
                      className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-medium" style={{ color: theme.accent }}>
                      {lightboxItem.category} · {lightboxItem.subtitle}
                    </p>
                    <h3 className="text-xl font-bold">{lightboxItem.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: theme.textMuted }}>
                      {lightboxItem.description}
                    </p>
                    <div className="pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: theme.border }}>
                      <span>{lightboxItem.meta}</span>
                      <strong style={{ color: theme.accent }}>{lightboxItem.price}</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
