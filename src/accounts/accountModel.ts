export interface Contact {
  email_address: string;
  phone_number: string; // should include the country code, format: “+15555555555”
  street_address: string[]; //The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array
  unit: string; //The specific apartment number if applicable
  city: string;
  state: string; // Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.
  country: string; // country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.
  postal_code: string;
}

export interface Identity {
  given_name: string; // required The first/given name of the user.
  family_name: string; //required The last name (surname) of the user.
  middle_name: string; // The middle name of the user.
  date_of_birth: Date; // Required The date of birth in "YYYY-MM-DD" format.
  tax_id: string; // Required if tax_id_type is set.
  tax_id_type: string; // required Required if tax_id is set.
  country_of_citizenship: string; //ISO 3166-1 alpha-3.
  country_of_birth: string; //ISO 3166-1 alpha-3.
  country_of_tax_residence: string; // required ISO 3166-1 alpha-3.
  funding_source: string[]; // required Can be one or more of the following: employment_income, investments, inheritance, business_income, savings, family.
  liquidity_needs: string; // The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value.
  // very_important important somewhat_important does_not_matter
  investment_experience_with_stocks: string;
  // The user's level of expertise and familiarity with investing in US Equities.
  // none 1_to_5_years over_5_years
  investment_experience_with_options: string;
  // The user's level of expertise and familiarity with investing in Options.
  // none 1_to_5_years over_5_years
  risk_tolerance: string; //The user's investment risk tolerance.
  // conservative moderate significant_risk
  investment_objective: string; //The user's investment objective.
  //generate_income preserve_wealth market_speculation growth balance_preserve_wealth_with_growth
  investment_time_horizon: string;
  //The expected period of time the user plan to invest to achieve his/her financial goal(s)
  //less_than_1_year 1_to_2_years 3_to_5_years 6_to_10_years more_than_10_years
  annual_income_min: number;
  //The lower bound of the user's annual income.
  annual_income_max: number;
  //The upper bound of the user's annual income.
  liquid_net_worth_min: number;
  //The lower bound of the user's liquid net worth.
  liquid_net_worth_max: number;
  //The upper bound of the user's liquid net worth.
  total_net_worth_min: number;
  // The lower bound of the user's total net worth.
  total_net_worth_max: number;
  // The upper bound of the user's total net worth.
  visa_type: string;
  // Only used to collect visa types for users residing in the USA.
  visa_expiration_date: Date; //Required if visa_type is set.
  date_of_departure_from_usa: Date; // Required if visa_type = B1 or B2
  permanent_resident: boolean; //Only used to collect permanent residence status in the USA.
  marital_status: string; // The marital status of the user.
  // SINGLE MARRIED DIVORCED WIDOWED
  number_of_dependents: number;
  // The number of dependents the user has.
}

export interface Agreement {
  agreement: string; //margin_agreement account_agreement customer_agreement crypto_agreement options_agreement
  signed_at: Date; // required
  // The timestamp the agreement was signed.
  ip_address: string;
  // required
  // The ip_address the signed agreements were sent from by the user.
  revision: string;
  // The agreement revision.
  // The format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.
  // If the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the Alpaca Documents Library.
}

enum AccountStatusType {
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

enum CryptoStatusType {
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

enum KycResultsType {
  IDENTITY_VERIFICATION = "IDENTITY_VERIFICATION",
  TAX_IDENTIFICATION = "TAX_IDENTIFICATION",
  ADDRESS_VERIFICATION = "ADDRESS_VERIFICATION",
  DATE_OF_BIRTH = "DATE_OF_BIRTH",
  INVALID_IDENTITY_PASSPORT = "INVALID_IDENTITY_PASSPORT",
  SELFIE_VERIFICATION = "SELFIE_VERIFICATION",
  PEP = "PEP",
  FAMILY_MEMBER_PEP = "FAMILY_MEMBER_PEP",
  CONTROL_PERSON = "CONTROL_PERSON",
  AFFILIATED = "AFFILIATED",
  VISA_TYPE_OTHER = "VISA_TYPE_OTHER",
  W8BEN_CORRECTION = "W8BEN_CORRECTION",
  COUNTRY_NOT_SUPPORTED = "COUNTRY_NOT_SUPPORTED",
  WATCHLIST_HIT = "WATCHLIST_HIT",
  OTHER = "OTHER",
  OTHER_PARTNER = "OTHER_PARTNER",
}

enum SummaryType {
  PASS = "pass",
  FAIL = "fail",
}

interface KycResults {
  reject: KycResultsType;
  accept: KycResultsType;
  indeterminate: KycResultsType;
  additional_information: string;
  summary: SummaryType;
}

enum CurrencyType {
  USD = "USD", // US Dollar
  JPY = "JPY", // Japanese Yen
  EUR = "EUR", // Euro
  CAD = "CAD", // Canadian Dollar
  GBP = "GBP", // British Pound Sterling
  CHF = "CHF", // Swiss Franc
  TRY = "TRY", // Turkish Lira
  AUD = "AUD", // Australian Dollar
  CZK = "CZK", // Czech Koruna
  SEK = "SEK", // Swedish Krona
  DKK = "DKK", // Danish Krone
  SGD = "SGD", // Singapore Dollar
  HKD = "HKD", // Hong Kong Dollar
  HUF = "HUF", // Hungarian Forint
  NZD = "NZD", // New Zealand Dollar
  NOK = "NOK", // Norwegian Krone
  PLN = "PLN", // Poland Złoty
}

enum EmploymentStatusType {
  UNEMPLOYED = "unemployed",
  EMPLOYED = "employed",
  STUDENT = "student",
  RETIRED = "retired",
}

enum ContextType {
  CONTROLLED_FIRM = "CONTROLLED_FIRM",
  IMMEDIATE_FAMILY_EXPOSED = "IMMEDIATE_FAMILY_EXPOSED",
  AFFILIATE_FIRM = "AFFILIATE_FIRM",
}

interface Context {
  context_type: ContextType;
  company_name: string;
  company_street_address: string;
  company_city: string;
  company_state: string;
  company_country: string;
  company_compliance_email: string;
  given_name: string;
  family_name: string;
}

interface Disclosures {
  employment_status: EmploymentStatusType;
  employer_name: string;
  employer_address: string;
  employment_position: string;
  is_control_person: boolean;
  is_affiliated_exchange_or_finra: boolean;
  is_politically_exposed: boolean;
  immediate_family_exposed: boolean;
  context: Context[] | null;
}

enum DocumentType {
  ACCOUNT_APPROVAL_LETTER = "account_approval_letter",
  ADDRESS_VERIFICATION = "address_verification",
  CIP_RESULT = "cip_result",
  COMPANY_FORMATION = "company_formation",
  DATE_OF_BIRTH_VERIFICATION = "date_of_birth_verification",
  ENTITY_OPERATING_DOCUMENT = "entity_operating_document",
  ENTITY_REGISTRATION = "entity_registration",
  HIO_DECLARATION_FORM = "hio_declaration_form",
  IDENTITY_VERIFICATION = "identity_verification",
  LIMITED_TRADING_AUTHORIZATION = "limited_trading_authorization",
  PEP_DECLARATION_FORM = "pep_declaration_form",
  TAX_ID_VERIFICATION = "tax_id_verification",
  W8BEN = "w8ben",
  W9 = "w9",
}

interface Document {
  id: string;
  document_type: DocumentType;
  document_sub_type: string;
  mime_type: string;
  created_at: Date;
}

interface TrustedContact {
  given_name: string;
  family_name: string;
  email_address?: string;
  phone_number?: string;
  street_address?: string[];
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
}

interface MinorIdentity {
  given_name: string;
  family_name: string;
  date_of_birth: string; // ISO date format
}

enum AccountType {
  Individual = "individual",
  Joint = "joint",
  Custodial = "custodial",
  Corporate = "corporate",
  IRA = "ira",
}

enum AccountSubType {
  Roth = "roth",
  Traditional = "traditional",
}

enum CustodialAccountType {
  UGMA = "UGMA",
  UTMA = "UTMA",
}

enum TaxIdType {
  USA_SSN = "USA_SSN",
  ARG_CUIL = "ARG_CUIL",
  ARG_CUIT = "ARG_CUIT",
  AUS_ABN = "AUS_ABN",
  AUS_AUS = "AUS_AUS",
  BGR_PIN = "BGR_PIN",
  BRA_CPF = "BRA_CPF",
  CHL_RUT = "CHL_RUT",
  CHN_TIN = "CHN_TIN",
  COL_NIT = "COL_NIT",
  CRI_NITE = "CRI_NITE",
  DEU_TAX_ID = "DEU_TAX_ID",
  DOM_RNC = "DOM_RNC",
  ECU_RUC = "ECU_RUC",
  FRA_SPI = "FRA_SPI",
  GBR_UTR = "GBR_UTR",
  GBR_NINO = "GBR_NINO",
  GTM_NIT = "GTM_NIT",
  HND_RTN = "HND_RTN",
  HUN_EYRE = "HUN_EYRE",
  IDN_NPWP = "IDN_NPWP",
  IND_PAN = "IND_PAN",
  ISR_TAX_ID = "ISR_TAX_ID",
  ITA_TAX_ID = "ITA_TAX_ID",
  JPN_TAX_ID = "JPN_TAX_ID",
  MEX_RFC = "MEX_RFC",
  NIC_RUC = "NIC_RUC",
  NLD_TIN = "NLD_TIN",
  PAN_RUC = "PAN_RUC",
  PER_RUC = "PER_RUC",
  PHL_TIN = "PHL_TIN",
  SGP_NRIC = "SGP_NRIC",
  SGP_FIN = "SGP_FIN",
  SGP_ASGD = "SGP_ASGD",
  SGP_ITR = "SGP_ITR",
}

export interface AccountConfigurations {
  dtbp_check: DtbpCheck;
  trade_confirm_email: TradeConfirmEmail;
  suspend_trade: boolean;
  no_shorting: boolean;
  fractional_trading: boolean;
  max_margin_multiplier: MaxMarginMultiplier;
  max_options_trading_level: MaxOptionsTradingLevel;
  pdt_check: string;
  ptp_no_exception_entry: string;
}

export interface Beneficiary {
  given_name: string;
  middle_name: string;
  family_name: string;
  date_of_birth: string;
  tax_id: string;
  tax_id_type: string;
  relationship: string;
  type: string;
  share_pct: string;
}

enum DtbpCheck {
  BOTH = "both",
  ENTRY = "entry",
  EXIT = "exit",
}

enum TradeConfirmEmail {
  ALL = "all",
  NONE = "none",
}

type MaxMarginMultiplier = "1" | "2";

enum MaxOptionsTradingLevel {
  DISABLED = 0,
  COVERED_CALL = 1,
  LONG_CALL = 2,
  SPREADS = 3,
}

enum CashInterestUSDAprTierStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  PENDING_CHANGE = "PENDING_CHANGE",
}

enum FpslUSStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

interface CashInterestUSD {
  apr_tier_name: string;
  status: CashInterestUSDAprTierStatus;
}

interface CashInterest {
  USD: CashInterestUSD;
}

interface FPSLUS {
  tier_id: string;
  status: FpslUSStatus;
}

interface FPSL {
  US: FPSLUS;
}

interface USD {
  last_equity: string;
}

export interface Account {
  id: string;
  account_number: string | null;
  status: AccountStatusType;
  cryptoStatus: CryptoStatusType;
  kyc_results: KycResults;
  currency: CurrencyType;
  last_equity: string;
  created_at: Date;
  contact: Contact;
  street_address: string[];
  unit: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  identity: Identity;
  disclosures: Disclosures;
  agreements: Agreement[];
  signed_at: Date;
  ip_address: string;
  revision: string;
  documents: Document[];
  trusted_contact: TrustedContact;
  account_name: string;
  account_type: AccountType;
  account_sub_type: AccountSubType;
  custodial_account_type: CustodialAccountType;
  minor_identity: MinorIdentity;
  trading_configurations: AccountConfigurations;
  usd: USD;
  enabled_assets: string[];
  beneficiaries: Beneficiary[];
  cash_interest: CashInterest;
  fpsl: FPSL;
}

enum AccountDetailsStatusType {
  ONBOARDING = "ONBOARDING",
  SUBMISSION_FAILED = "SUBMISSION_FAILED",
  SUBMITTED = "SUBMITTED",
  ACCOUNT_UPDATED = "ACCOUNT_UPDATED",
  APPROVAL_PENDING = "APPROVAL_PENDING",
  ACTIVE = "ACTIVE",
  REJECTED = "REJECTED",
}

export interface AccountDetails {
  id: string;
  account_number: string;
  status: AccountDetailsStatusType;
  currency: string;
  cash: string;
  portfolio_value: string;
  non_marginable_buying_power: string;
  accrued_fees: string;
  pending_transfer_in: string;
  pending_transfer_out: string;
  pattern_day_trader: string;
  trade_suspended_by_user: boolean;
  trading_blocked: boolean;
  transfers_blocked: boolean;
  account_blocked: boolean;
  created_at: Date;
  shorting_enabled: boolean;
  long_market_value: string;
  short_market_value: string;
  equity: string;
  last_equity: string;
  multiplier: string;
  buying_power: string;
  initial_margin: string;
  maintenance_margin: string;
  sma: string;
  daytrade_count: number;
  balance_asof: string;
  last_maintenance_margin: string;
  daytrading_buying_power: string;
  regt_buying_power: string;
  options_buying_power: string;
  options_approved_level: number;
  options_trading_level: MaxOptionsTradingLevel;
  intraday_adjustments: string;
  pending_reg_taf_fees: string;
}

enum AssetStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

enum AssetClass {
  US_EQUITY = "us_equity",
  US_OPTION = "us_option",
  CRYPTO = "crypto",
}

enum CryptoExchange {
  ETSX = "ETSX",
  FTXU = "FTXU",
}

enum StockExchange {
  AMEX = "AMEX",
  ARCA = "ARCA",
  BATS = "BATS",
  NYSE = "NYSE",
  NASDAQ = "NASDAQ",
  NYSEARCA = "NYSEARCA",
  OTC = "OTC",
}

enum AssetAttribute {
  PTP_NO_EXCEPTION = "ptp_no_exception",
  PTP_WITH_EXCEPTION = "ptp_with_exception",
  IPO = "ipo",
  HAS_OPTIONS = "has_options",
  OPTIONS_LATE_CLOSE = "options_late_close",
}

export interface Asset {
  id: string;
  class: AssetClass;
  exchange: StockExchange | CryptoExchange;
  symbol: string;
  name: string;
  status: AssetStatus;
  tradable: boolean;
  marginable: boolean;
  shortable: boolean;
  easy_to_borrow: boolean;
  fractionable: boolean;
  maintenance_margin_requirement?: number;
  margin_requirement_long?: string;
  margin_requirement_short?: string;
  attributes?: AssetAttribute[];
}
