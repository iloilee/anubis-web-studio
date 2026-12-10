import { CheckCircle2, Inbox, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TEMPLATES } from '../data/catalog';
import type { ConsultationRequest, TemplateConfig } from '../types/template';
import {
  type ConsultationFormInput,
  validateConsultationForm,
} from '../utils/inquiryValidation';

interface ConsultationModalProps {
  isOpen: boolean;
  initialMode?: 'form' | 'history';
  preselectedTemplate?: TemplateConfig | null;
  savedRequests: ConsultationRequest[];
  onClose: () => void;
  onSubmitRequest: (request: ConsultationRequest) => void;
}

const PACKAGE_OPTIONS = [
  'Tùy biến từ mẫu có sẵn (Bàn giao 10–14 ngày)',
  'Thiết kế giao diện riêng theo nhận diện thương hiệu',
  'Thiết kế Website + Tích hợp tính năng đặt lịch / thương mại điện tử',
  'Tư vấn sơ bộ chọn mẫu phù hợp ngành nghề',
];

export function ConsultationModal({
  isOpen,
  initialMode = 'form',
  preselectedTemplate,
  savedRequests,
  onClose,
  onSubmitRequest,
}: ConsultationModalProps) {
  const [activeTab, setActiveTab] = useState<'form' | 'history'>(initialMode);
  const [form, setForm] = useState<ConsultationFormInput>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    templateSlug: preselectedTemplate?.slug ?? '',
    packageScope: PACKAGE_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialMode);
      setSubmittedRecord(null);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        templateSlug: preselectedTemplate?.slug ?? prev.templateSlug,
      }));
    }
  }, [isOpen, initialMode, preselectedTemplate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const matchedTemplate = TEMPLATES.find((t) => t.slug === form.templateSlug);
    const record: ConsultationRequest = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      companyName: form.companyName.trim(),
      templateSlug: form.templateSlug,
      templateName: matchedTemplate
        ? `${matchedTemplate.name} (${matchedTemplate.nameVi})`
        : 'Tư vấn chọn mẫu phù hợp',
      packageScope: form.packageScope,
      notes: form.notes.trim(),
      createdAt: new Date().toLocaleString('vi-VN'),
    };

    onSubmitRequest(record);
    setSubmittedRecord(record);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      templateSlug: preselectedTemplate?.slug ?? '',
      packageScope: PACKAGE_OPTIONS[0],
      notes: '',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="consultation-modal-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              Yêu cầu tư vấn & Đặt thiết kế website
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Phản hồi đề xuất cấu trúc và báo giá chi tiết trong 24 giờ làm việc.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ yêu cầu tư vấn"
            className="p-2 text-slate-500 hover:text-slate-950 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-6 pt-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              activeTab === 'form'
                ? 'bg-slate-950 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Gửi yêu cầu mới
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              activeTab === 'history'
                ? 'bg-slate-950 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Đã gửi ({savedRequests.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'history' ? (
            savedRequests.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Chưa có yêu cầu tư vấn nào được gửi từ trình duyệt này.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                >
                  Tạo yêu cầu ngay
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {savedRequests.map((req) => (
                  <article
                    key={req.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono-code font-semibold text-slate-800">{req.id}</span>
                      <span>{req.createdAt}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-950">{req.templateName}</p>
                    <p className="text-xs text-slate-600">{req.packageScope}</p>
                    <p className="text-xs text-slate-700 pt-2 border-t border-slate-200">
                      {req.fullName} · {req.phone} · {req.email}
                      {req.companyName ? ` · ${req.companyName}` : ''}
                    </p>
                    {req.notes && <p className="text-xs text-slate-600 italic">“{req.notes}”</p>}
                  </article>
                ))}
              </div>
            )
          ) : submittedRecord ? (
            <div className="py-6 space-y-5" data-testid="consultation-success">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold">Đã tiếp nhận yêu cầu thiết kế!</h3>
                  <p className="text-sm text-emerald-900 mt-1">
                    Mã hồ sơ <strong className="font-mono-code">{submittedRecord.id}</strong> cho
                    mẫu <strong>{submittedRecord.templateName}</strong> đã được lưu lại. Đội ngũ
                    tư vấn sẽ liên hệ qua số {submittedRecord.phone}.
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Hồ sơ yêu cầu của bạn đã được lưu lại trong mục “Đã gửi” để tiện theo dõi và đối
                chiếu thông tin bất cứ lúc nào.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('history')}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-900 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  Xem danh sách yêu cầu đã gửi
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                >
                  Quay lại thư viện mẫu
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="consult-fullName"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Họ và tên *
                  </label>
                  <input
                    id="consult-fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Nguyễn Văn An"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border min-h-[42px] focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.fullName
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Số điện thoại *
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0901 234 567"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border min-h-[42px] focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.phone
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email công việc *
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="an.nguyen@congty.vn"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border min-h-[42px] focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                      errors.email
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consult-company"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Tên doanh nghiệp / Thương hiệu
                  </label>
                  <input
                    id="consult-company"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="Không bắt buộc"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15 min-h-[42px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-template"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Mẫu website quan tâm (45 mẫu)
                </label>
                <select
                  id="consult-template"
                  value={form.templateSlug}
                  onChange={(e) => setForm({ ...form, templateSlug: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 bg-white focus:border-blue-700 focus:outline-none min-h-[42px]"
                >
                  <option value="">Chưa chọn cụ thể — Cần tư vấn mẫu phù hợp</option>
                  {TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.slug}>
                      {tpl.name} — {tpl.nameVi} ({tpl.demoConfig.brandName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-scope"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nhu cầu triển khai *
                </label>
                <select
                  id="consult-scope"
                  value={form.packageScope}
                  onChange={(e) => setForm({ ...form, packageScope: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 bg-white focus:border-blue-700 focus:outline-none min-h-[42px]"
                >
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Yêu cầu chi tiết hoặc ghi chú dự án
                </label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Ví dụ: Cần song ngữ Việt - Anh, tích hợp đặt lịch và hoàn thành trong tháng tới..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[42px]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer min-h-[42px]"
                >
                  Gửi yêu cầu thiết kế
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
