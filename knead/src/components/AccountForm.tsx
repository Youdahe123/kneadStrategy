import React, { useState } from "react";
import { AccountFormData } from "@/interfaces/AccountFormDataInterfaces";

// Form component
const AccountCreationForm: React.FC = () => {
  const [formData, setFormData] = useState<AccountFormData>({
    contact: {
      email_address: "",
      phone_number: "",
      street_address: [""],
      city: "",
      state: "",
      postal_code: "",
      country: "USA",
    },
    identity: {
      given_name: "",
      family_name: "",
      date_of_birth: "",
      tax_id: "",
      tax_id_type: "USA_SSN",
      country_of_citizenship: "USA",
      country_of_birth: "USA",
      country_of_tax_residence: "USA",
      funding_source: ["employment_income"],
    },
    disclosures: {
      is_control_person: false,
      is_affiliated_exchange_or_finra: false,
      is_politically_exposed: false,
      immediate_family_exposed: false,
    },
    agreements: {
      customer_agreement: false,
      margin_agreement: false,
      account_agreement: false,
      crypto_agreement: false,
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState(false);

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "street_address") {
      setFormData({
        ...formData,
        contact: {
          ...formData.contact,
          street_address: [value],
        },
      });
    } else {
      setFormData({
        ...formData,
        contact: {
          ...formData.contact,
          [name]: value,
        },
      });
    }
  };

  const handleIdentityChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "funding_source") {
      setFormData({
        ...formData,
        identity: {
          ...formData.identity,
          funding_source: [value],
        },
      });
    } else {
      setFormData({
        ...formData,
        identity: {
          ...formData.identity,
          [name]: value,
        },
      });
    }
  };

  const handleDisclosureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      disclosures: {
        ...formData.disclosures,
        [name]: checked,
      },
    });
  };

  const handleAgreementChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      agreements: {
        ...formData.agreements,
        [name]: checked,
      },
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    // Contact validations
    if (!formData.contact.email_address)
      newErrors.email_address = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.contact.email_address))
      newErrors.email_address = "Email is invalid";

    if (!formData.contact.phone_number)
      newErrors.phone_number = "Phone number is required";
    if (!formData.contact.street_address[0])
      newErrors.street_address = "Street address is required";
    if (!formData.contact.city) newErrors.city = "City is required";
    if (!formData.contact.state) newErrors.state = "State is required";
    if (!formData.contact.postal_code)
      newErrors.postal_code = "Postal code is required";
    // Identity validations
    if (!formData.identity.given_name)
      newErrors.given_name = "First name is required";
    if (!formData.identity.family_name)
      newErrors.family_name = "Last name is required";
    if (!formData.identity.date_of_birth)
      newErrors.date_of_birth = "Date of birth is required";
    if (!formData.identity.tax_id) newErrors.tax_id = "Tax ID is required";
    // Agreement validations
    if (!formData.agreements.customer_agreement)
      newErrors.customer_agreement = "You must agree to the customer agreement";
    if (!formData.agreements.account_agreement)
      newErrors.account_agreement = "You must agree to the account agreement";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus("Submitting...");
    setSubmissionError(false);

    try {
      // This is where you would make the API call to Alpaca
      // const response = await fetch('https://broker-api.alpaca.markets/v1/accounts', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': 'Basic YOUR_API_KEY'
      //   },
      //   body: JSON.stringify(formData)
      // });

      // if (!response.ok) {
      //   throw new Error('Failed to create account');
      // }

      // const data = await response.json();
      // console.log('Account created:', data);

      setSubmissionStatus("Account creation successful!");
      // Here you would handle the successful account creation
    } catch (error) {
      console.error("Error creating account:", error);
      setSubmissionStatus("Error creating account. Please try again.");
      setSubmissionError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fundingSources = [
    "employment_income",
    "investments",
    "inheritance",
    "business_income",
    "savings",
    "family",
  ];

  return (
    <div className="flex flex-col items-center justify-start w-full h-screen p-8 overflow-y-auto font-inter box-border">
      <h1 className="text-[1.75rem] mb-8 text-gray-800 text-center">
        Create Your Alpaca Account
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-xs">
          <h2 className="text-xl mb-6 text-blue-600 border-b border-gray-200 pb-2">
            Contact Information
          </h2>
          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="email_address"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email_address"
              name="email_address"
              value={formData.contact.email_address}
              onChange={handleContactChange}
              className={`w-full p-3 border ${
                errors.email_address ? "border-red-500" : "border-gray-300"
              } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
            />
            {errors.email_address && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email_address}
              </p>
            )}
          </div>
          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="phone_number"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone_number"
              name="phone_number"
              value={formData.contact.phone_number}
              onChange={handleContactChange}
              className={`w-full p-3 border ${
                errors.phone_number ? "border-red-500" : "border-gray-300"
              } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
            />
            {errors.phone_number && (
              <p className="text-red-500 text-xs mt-1">{errors.phone_number}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="street_address"
            >
              Street Address
            </label>
            <input
              type="text"
              id="street_address"
              name="street_address"
              value={formData.contact.street_address[0]}
              onChange={handleContactChange}
              className={`w-full p-3 border ${
                errors.street_address ? "border-red-500" : "border-gray-300"
              } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
            />
            {errors.street_address && (
              <p className="text-red-500 text-xs mt-1">
                {errors.street_address}
              </p>
            )}
          </div>
          <div className="flex gap-0 md:flex-row flex-col md:gap-4">
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-gray-600"
                htmlFor="city"
              >
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.contact.city}
                onChange={handleContactChange}
                className={`w-full p-3 border ${
                  errors.city ? "border-red-500" : "border-gray-300"
                } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
              />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1">{errors.city}</p>
              )}
            </div>
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-gray-600"
                htmlFor="state"
              >
                State
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.contact.state}
                onChange={handleContactChange}
                className={`w-full p-3 border ${
                  errors.state ? "border-red-500" : "border-gray-300"
                } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
              />
              {errors.state && (
                <p className="text-red-500 text-xs mt-1">{errors.state}</p>
              )}
            </div>
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-gray-600"
                htmlFor="postal_code"
              >
                Postal Code
              </label>
              <input
                type="text"
                id="postal_code"
                name="postal_code"
                value={formData.contact.postal_code}
                onChange={handleContactChange}
                className={`w-full p-3 border ${
                  errors.postal_code ? "border-red-500" : "border-gray-300"
                } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
              />
              {errors.postal_code && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.postal_code}
                </p>
              )}
            </div>
          </div>
          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="country"
            >
              Country
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-md text-base bg-white transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              id="country"
              name="country"
              value={formData.contact.country}
              onChange={handleContactChange}
            >
              <option value="USA">United States</option>
              <option value="CAN">Canada</option>
              <option value="GBR">United Kingdom</option>
              {/* {/ Add more countries as needed /} */}
            </select>
          </div>
        </div>

        <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-xs">
          <h2 className="text-xl mb-6 text-blue-600 border-b border-gray-200 pb-2">
            Identity Information
          </h2>
          <div className="flex gap-0 md:flex-row flex-col md:gap-4">
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-gray-600"
                htmlFor="given_name"
              >
                First Name
              </label>
              <input
                type="text"
                id="given_name"
                name="given_name"
                value={formData.identity.given_name}
                onChange={handleIdentityChange}
                className={`w-full p-3 border ${
                  errors.given_name ? "border-red-500" : "border-gray-300"
                } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
              />
              {errors.given_name && (
                <p className="text-red-500 text-xs mt-1">{errors.given_name}</p>
              )}
            </div>
            <div className="mb-4">
              <label
                className="block mb-2 font-medium text-gray-600"
                htmlFor="family_name"
              >
                Last Name*
              </label>
              <input
                type="text"
                id="family_name"
                name="family_name"
                value={formData.identity.family_name}
                onChange={handleIdentityChange}
                className={`w-full p-3 border ${
                  errors.family_name ? "border-red-500" : "border-gray-300"
                } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
              />
              {errors.family_name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.family_name}
                </p>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="date_of_birth"
            >
              Date of Birth*
            </label>
            <input
              type="date"
              id="date_of_birth"
              name="date_of_birth"
              value={formData.identity.date_of_birth}
              onChange={handleIdentityChange}
              className={`w-full p-3 border ${
                errors.date_of_birth ? "border-red-500" : "border-gray-300"
              } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
            />
            {errors.date_of_birth && (
              <p className="text-red-500 text-xs mt-1">
                {errors.date_of_birth}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="tax_id"
            >
              Tax ID (SSN)*
            </label>
            <input
              type="text"
              id="tax_id"
              name="tax_id"
              value={formData.identity.tax_id}
              onChange={handleIdentityChange}
              className={`w-full p-3 border ${
                errors.tax_id ? "border-red-500" : "border-gray-300"
              } rounded-md text-base transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100`}
            />
            {errors.tax_id && (
              <p className="text-red-500 text-xs mt-1">{errors.tax_id}</p>
            )}
          </div>

          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="tax_id_type"
            >
              Tax ID Type*
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-md text-base bg-white transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              id="tax_id_type"
              name="tax_id_type"
              value={formData.identity.tax_id_type}
              onChange={handleIdentityChange}
            >
              <option value="USA_SSN">USA SSN</option>
              <option value="USA_ITIN">USA ITIN</option>
              {/* Add more tax ID types as needed */}
            </select>
          </div>

          <div className="mb-4">
            <label
              className="block mb-2 font-medium text-gray-600"
              htmlFor="funding_source"
            >
              Primary Funding Source*
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-md text-base bg-white transition-colors focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              id="funding_source"
              name="funding_source"
              value={formData.identity.funding_source[0]}
              onChange={handleIdentityChange}
            >
              {fundingSources.map((source) => (
                <option key={source} value={source}>
                  {source
                    .split("_")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-xs">
          <h2 className="text-xl mb-6 text-blue-600 border-b border-gray-200 pb-2">
            Disclosures
          </h2>
          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="is_control_person"
              name="is_control_person"
              checked={formData.disclosures.is_control_person}
              onChange={handleDisclosureChange}
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="is_control_person"
            >
              I am a control person of a publicly traded company
            </label>
          </div>

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="is_affiliated_exchange_or_finra"
              name="is_affiliated_exchange_or_finra"
              checked={formData.disclosures.is_affiliated_exchange_or_finra}
              onChange={handleDisclosureChange}
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="is_affiliated_exchange_or_finra"
            >
              I am affiliated with a broker-dealer, exchange, or FINRA
            </label>
          </div>

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="is_politically_exposed"
              name="is_politically_exposed"
              checked={formData.disclosures.is_politically_exposed}
              onChange={handleDisclosureChange}
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="is_politically_exposed"
            >
              I am a politically exposed person
            </label>
          </div>

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="immediate_family_exposed"
              name="immediate_family_exposed"
              checked={formData.disclosures.immediate_family_exposed}
              onChange={handleDisclosureChange}
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="immediate_family_exposed"
            >
              I have an immediate family member who is a politically exposed
              person
            </label>
          </div>
        </div>

        <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-xs">
          <h2 className="text-xl mb-6 text-blue-600 border-b border-gray-200 pb-2">
            Agreements
          </h2>
          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="customer_agreement"
              name="customer_agreement"
              checked={formData.agreements.customer_agreement}
              onChange={handleAgreementChange}
              required
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="customer_agreement"
            >
              I agree to the{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Customer Agreement
              </a>
              *
            </label>
          </div>
          {errors.customer_agreement && (
            <p className="text-red-500 text-xs mt-1">
              {errors.customer_agreement}
            </p>
          )}

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="margin_agreement"
              name="margin_agreement"
              checked={formData.agreements.margin_agreement}
              onChange={handleAgreementChange}
            />
            <label className="text-sm text-gray-600" htmlFor="margin_agreement">
              I agree to the{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Margin Agreement
              </a>
            </label>
          </div>

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="account_agreement"
              name="account_agreement"
              checked={formData.agreements.account_agreement}
              onChange={handleAgreementChange}
              required
            />
            <label
              className="text-sm text-gray-600"
              htmlFor="account_agreement"
            >
              I agree to the{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Account Agreement
              </a>
              *
            </label>
          </div>
          {errors.account_agreement && (
            <p className="text-red-500 text-xs mt-1">
              {errors.account_agreement}
            </p>
          )}

          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              className="mt-1 mr-2"
              id="crypto_agreement"
              name="crypto_agreement"
              checked={formData.agreements.crypto_agreement}
              onChange={handleAgreementChange}
            />
            <label className="text-sm text-gray-600" htmlFor="crypto_agreement">
              I agree to the{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Cryptocurrency Agreement
              </a>
            </label>
          </div>
        </div>

        <button
          className="w-full bg-blue-600 text-white py-3 px-6 border-0 rounded-md text-base font-medium cursor-pointer transition-colors hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </button>

        {submissionStatus && (
          <div
            className={`p-4 mt-4 rounded-md text-center ${
              submissionError
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {submissionStatus}
          </div>
        )}
      </form>
    </div>
  );
};

export default AccountCreationForm;
