export interface EnquiryPayload {
  customerName: string;
  businessName?: string;
  whatsappNumber: string;
  email?: string;
  interestedService: string;
  selectedPackage?: 'starter' | 'standard' | 'premium' | '';
  pricingType?: 'founding' | 'regular';
  customModulesCount?: number;
  customModulesNotes?: string;
  requirements: string;
  website?: string;
}

export interface EnquiryRecord {
  id: number;
  reference_id: string;
  customer_name: string;
  business_name: string;
  whatsapp_number: string;
  email: string;
  interested_service: string;
  selected_package: string;
  pricing_type: string;
  custom_modules_count: number;
  custom_modules_notes: string;
  package_price: number;
  modules_cost: number;
  savings: number;
  estimated_price: number;
  requirements: string;
  status: string;
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

async function handleJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`) as Error & {
      status?: number;
      fieldErrors?: Record<string, string[]>;
    };
    err.status = res.status;
    err.fieldErrors = data.fieldErrors;
    throw err;
  }
  return data as T;
}

export async function submitEnquiry(payload: EnquiryPayload) {
  const res = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleJson<{
    message: string;
    enquiry: {
      referenceId: string;
      estimatedPrice: number;
      savings: number;
      selectedPackage: string;
      pricingType: string;
      customModulesCount: number;
      status: string;
      createdAt: string;
    };
  }>(res);
}

export async function adminLogin(email: string, password: string) {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  return handleJson<{ admin: { id: number; email: string } }>(res);
}

export async function adminLogout() {
  const res = await fetch('/api/admin/logout', {
    method: 'POST',
    credentials: 'include',
  });
  return handleJson<{ ok: boolean }>(res);
}

export async function fetchAdminMe() {
  const res = await fetch('/api/admin/me', {
    credentials: 'include',
  });
  return handleJson<{ admin: { id: number; email: string } }>(res);
}

export async function fetchAdminEnquiries(params?: { search?: string; status?: string }) {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.status) qs.set('status', params.status);
  const res = await fetch(`/api/admin/enquiries?${qs.toString()}`, {
    credentials: 'include',
  });
  return handleJson<{
    enquiries: EnquiryRecord[];
    stats: { total: number; byStatus: Record<string, number> };
    statuses: string[];
  }>(res);
}

export async function updateAdminEnquiry(
  id: number,
  body: { status?: string; internalNotes?: string }
) {
  const res = await fetch(`/api/admin/enquiries/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  return handleJson<{ enquiry: EnquiryRecord }>(res);
}
