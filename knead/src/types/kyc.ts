export type KycStatus = "pending" | "verified" | "rejected";

export interface Contact {
  email_address: string;
  phone_number: string;
  street_address: string[];
  unit?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Identity {
  given_name: string;
  family_name: string;
  middle_name?: string;
  date_of_birth: string;
  tax_id: string;
  tax_id_type: string;
  country_of_citizenship: string;
  country_of_birth: string;
  country_of_tax_residence: string;
  funding_source: string[];
  liquidity_needs: string;
  investment_experience_with_stocks: string;
  investment_experience_with_options: string;
  risk_tolerance: string;
  investment_objective: string;
  investment_time_horizon: string;
  annual_income_min: number;
  annual_income_max: number;
  liquid_net_worth_min: number;
  liquid_net_worth_max: number;
  total_net_worth_min: number;
  total_net_worth_max: number;
  visa_type?: string;
  visa_expiration_date?: string;
  date_of_departure_from_usa?: string;
  permanent_resident?: boolean;
  marital_status?: string;
  number_of_dependents?: number;
}

export interface Disclosures {
  employment_status: string;
  employer_name?: string;
  employer_address?: string;
  employment_position?: string;
  is_control_person: boolean;
  is_affiliated_exchange_or_finra: boolean;
  is_politically_exposed: boolean;
  immediate_family_exposed: boolean;
  context?: {
    context_type: string;
    company_name: string;
    company_street_address: string;
    company_city: string;
    company_state: string;
    company_country: string;
    company_compliance_email: string;
    given_name: string;
    family_name: string;
  }[];
}

export interface Agreement {
  agreement: string;
  signed_at: string;
  ip_address: string;
  revision?: string;
}

export interface KycFormData {
  contact: Contact;
  identity: Identity;
  disclosures: Disclosures;
  agreements: Agreement[];
}
