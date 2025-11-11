export interface BusinessData {
  name: string;
  category: string;
  description?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  website?: string;
  colors?: {
    primary: string;
    secondary: string;
  };
}

export interface GeneratedSite {
  id: string;
  businessData: BusinessData;
  html: string;
  css: string;
  createdAt: Date;
  subdomain?: string;
}
