import type { ConsultationRequest } from '../types/template';

export interface ConsultationFormInput {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  templateSlug: string;
  packageScope: string;
  notes: string;
}

export interface ConsultationValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ConsultationFormInput, string>>;
}

const STORAGE_KEY = 'vela_studio_consultation_requests_v1';

export function validateConsultationForm(
  input: ConsultationFormInput
): ConsultationValidationResult {
  const errors: Partial<Record<keyof ConsultationFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ tên đầy đủ (tối thiểu 2 ký tự).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim()) {
    errors.email = 'Vui lòng nhập địa chỉ email liên hệ.';
  } else if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@congty.vn).';
  }

  const cleanedPhone = input.phone.replace(/[\s.-]/g, '');
  if (!cleanedPhone) {
    errors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
  } else if (!/^(\+?84|0)[0-9]{8,10}$/.test(cleanedPhone)) {
    errors.phone = 'Số điện thoại cần có 9–11 chữ số hợp lệ tại Việt Nam.';
  }

  if (!input.packageScope.trim()) {
    errors.packageScope = 'Vui lòng chọn nhu cầu triển khai website.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function loadConsultationRequests(): ConsultationRequest[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveConsultationRequest(
  request: ConsultationRequest
): ConsultationRequest[] {
  const existing = loadConsultationRequests();
  const next = [request, ...existing];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }
  return next;
}
