export type LocalizedString = {
  en: string;
  am?: string;
  ti?: string;
  ar?: string;
  es?: string;
};

export type EventCategory =
  | "liturgy"
  | "holiday"
  | "fasting"
  | "youth"
  | "education"
  | "community"
  | "fundraising"
  | "other";

export type FastingLevel = "none" | "partial" | "full";

export type PortableTextBlock = {
  _type: string;
  _key?: string;
  children?: Array<{
    _type: string;
    _key?: string;
    text: string;
    marks?: string[];
  }>;
  markDefs?: unknown[];
  style?: string;
};

export type SanityImage = {
  asset: { url: string };
  hotspot?: { x: number; y: number };
};

export type SanityFund = {
  _id: string;
  title: LocalizedString;
  slug: { current: string };
  description?: string;
  is_active: boolean;
  sort_order?: number;
};

export type CampaignStatus = "active" | "paused" | "completed" | "cancelled";

export type SanityCampaign = {
  _id: string;
  title: LocalizedString;
  slug: { current: string };
  description?: PortableTextBlock[];
  image?: SanityImage;
  goal_amount: number;
  current_amount: number;
  donor_count?: number;
  start_date: string;
  end_date?: string;
  status: CampaignStatus;
  fund?: SanityFund;
  is_featured?: boolean;
  suggested_amounts?: number[];
  payment_note?: string;
};

export type GivingSettings = {
  _id: string;
  zelle_handle?: string;
  cashapp_handle?: string;
  venmo_handle?: string;
  paypal_link?: string;
  check_payable_to?: string;
  mailing_address?: string;
  default_suggested_amounts?: number[];
  giving_note?: string;
};

export type SanityEvent = {
  _id: string;
  title: LocalizedString;
  slug: { current: string };
  start_date: string;
  end_date?: string;
  all_day?: boolean;
  category: EventCategory;
  fasting_level?: FastingLevel;
  location?: string;
  description?: {
    en?: PortableTextBlock[];
    am?: PortableTextBlock[];
  };
  image?: SanityImage;
  featured?: boolean;
  recurring?: boolean;
};
