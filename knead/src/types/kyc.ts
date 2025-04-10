export type KycStatus = "pending" | "verified" | "rejected";

export interface Contact {
  email_address: string;
  phone_number: string;
  street_address: string[];
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Identity {
  given_name: string;
  family_name: string;
  date_of_birth: string;
  tax_id: string;
  tax_id_type: string;
  country_of_citizenship: string;
  country_of_birth: string;
  country_of_tax_residence: string;
  funding_source: string[];
}

export interface Disclosures {
  is_control_person: boolean;
  is_affiliated_exchange_or_finra: boolean;
  is_politically_exposed: boolean;
  immediate_family_exposed: boolean;
}

export interface Agreement {
  agreement: string;
  signed_at: string;
  ip_address: string;
}

export interface Suitability {
  annual_income: string;
  liquid_net_worth: string;
  total_net_worth: string;
  risk_tolerance: string;
  investment_objectives: string[];
  investment_experience: {
    stocks: string;
    bonds: string;
    options: string;
    cryptocurrencies: string;
  };
  time_horizon: string;
  liquidity_needs: string;
}

export interface TradingProfile {
  trading_frequency: string;
  preferred_strategies: string[];
  max_position_size: number;
  stop_loss_percentage: number;
  risk_management_level: string;
}

export interface KycFormData {
  contact: Contact;
  identity: Identity;
  disclosures: Disclosures;
  agreements: Agreement[];
  suitability: Suitability;
  trading_profile: TradingProfile;
}
