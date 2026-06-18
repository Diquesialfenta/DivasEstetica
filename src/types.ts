export interface Appointment {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  specialRequests?: string;
  createdAt: string;
  status: 'pending' | 'confirmed';
}

export interface ServiceItem {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
}

export interface FeatureDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'expert' | 'product' | 'treatment' | 'result';
  details: string[];
  ctaText?: string;
}
