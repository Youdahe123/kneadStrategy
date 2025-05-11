export interface AccountFormData {
  contact: {
    email_address: string;
    phone_number: string;
    street_address: string[];
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
  identity: {
    given_name: string;
    family_name: string;
    date_of_birth: string;
    tax_id: string;
    tax_id_type: string;
    country_of_citizenship: string;
    country_of_birth: string;
    country_of_tax_residence: string;
    funding_source: string[];
  };
  disclosures: {
    is_control_person: boolean;
    is_affiliated_exchange_or_finra: boolean;
    is_politically_exposed: boolean;
    immediate_family_exposed: boolean;
  };
  agreements: {
    customer_agreement: boolean;
    margin_agreement?: boolean;
    account_agreement: boolean;
    crypto_agreement?: boolean;
  };
}

export enum AccountStatusType {
  INACTIVE = "INACTIVE",
  ONBOARDING = "ONBOARDING",
  SUBMITTED = "SUBMITTED",
  SUBMISSION_FAILED = "SUBMISSION_FAILED",
  ACTION_REQUIRED = "ACTION_REQUIRED",
  ACCOUNT_UPDATED = "ACCOUNT_UPDATED",
  APPROVAL_PENDING = "APPROVAL_PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  ACTIVE = "ACTIVE",
  ACCOUNT_CLOSED = "ACCOUNT_CLOSED",
}
