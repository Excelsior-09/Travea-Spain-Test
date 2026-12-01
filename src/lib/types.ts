import { BundleId, ColorId, Market } from './config';

export interface OrderItem {
  bundleId: BundleId;
  colors: ColorId[];
}

export interface CustomerData {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
}

export interface OrderSubmissionPayload {
  market: Market;
  bundleId: BundleId;
  colors: ColorId[];
  customer: CustomerData;
}

export interface OrderSubmissionResult {
  success: boolean;
  orderRef?: string;
  error?: string;
  details?: Record<string, string>;
}
