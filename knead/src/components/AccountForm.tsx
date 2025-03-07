import React, { useState } from 'react';
import styled from 'styled-components';
import { AccountFormData } from '../interfaces/AccountFormDataInterfaces';

// Styled Components
const FormContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start; /* Align items to the top */
    align-items: center;
    width: 100%; /* Full width */
    height: 100vh; /* Full height */
    padding: 2rem;
    overflow-y: auto; /* Enable vertical scrolling */
    font-family: 'Inter', sans-serif;
    box-sizing: border-box;
`;
const FormTitle = styled.h1`
  font-size: 1.75rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;`
;
const Section = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);`
;
const SectionTitle = styled.h2`
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
  color: #2563eb;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 0.5rem;`
;
const FormGroup = styled.div`
  margin-bottom: 1rem;`
;
const FormRow = styled.div`
  display: flex;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0;
  }`
;
const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #4b5563;`
;
const Input = styled.input<{ error?: boolean }>`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${props => (props.error ? '#ef4444' : '#d1d5db')};
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
  }`
;
const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 1rem;
  background-color: white;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
  }`
;
const CheckboxGroup = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 1rem;`
;
const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  margin-top: 0.25rem;
  margin-right: 0.5rem;`
;
const CheckboxLabel = styled.label`
  font-size: 0.875rem;
  color: #4b5563;`
;
const ErrorText = styled.p`
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;`
;
const SubmitButton = styled.button`
  background-color: #2563eb;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  width: 100%;

  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
  }`
;
const StatusMessage = styled.div<{ isError?: boolean }>`
  padding: 1rem;
  margin-top: 1rem;
  border-radius: 4px;
  text-align: center;
  background-color: ${props => (props.isError ? '#fee2e2' : '#dcfce7')};
  color: ${props => (props.isError ? '#b91c1c' : '#15803d')};
`;
// Form component
const AccountCreationForm: React.FC = () => {
  const [formData, setFormData] = useState<AccountFormData>({
    contact: {
      email_address: '',
      phone_number: '',
      street_address: [''],
      city: '',
      state: '',
      postal_code: '',
      country: 'USA',
    },
    identity: {
      given_name: '',
      family_name: '',
      date_of_birth: '',
      tax_id: '',
      tax_id_type: 'USA_SSN',
      country_of_citizenship: 'USA',
      country_of_birth: 'USA',
      country_of_tax_residence: 'USA',
      funding_source: ['employment_income'],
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
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'street_address') {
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
  const handleIdentityChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'funding_source') {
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
    if (!formData.contact.email_address) newErrors.email_address = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.contact.email_address)) newErrors.email_address = 'Email is invalid';

    if (!formData.contact.phone_number) newErrors.phone_number = 'Phone number is required';
    if (!formData.contact.street_address[0]) newErrors.street_address = 'Street address is required';
    if (!formData.contact.city) newErrors.city = 'City is required';
    if (!formData.contact.state) newErrors.state = 'State is required';
    if (!formData.contact.postal_code) newErrors.postal_code = 'Postal code is required';
    // Identity validations
    if (!formData.identity.given_name) newErrors.given_name = 'First name is required';
    if (!formData.identity.family_name) newErrors.family_name = 'Last name is required';
    if (!formData.identity.date_of_birth) newErrors.date_of_birth = 'Date of birth is required';
    if (!formData.identity.tax_id) newErrors.tax_id = 'Tax ID is required';
    // Agreement validations
    if (!formData.agreements.customer_agreement) newErrors.customer_agreement = 'You must agree to the customer agreement';
    if (!formData.agreements.account_agreement) newErrors.account_agreement = 'You must agree to the account agreement';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus('Submitting...');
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

      setSubmissionStatus('Account creation successful!');
      // Here you would handle the successful account creation
    } catch (error) {
      console.error('Error creating account:', error);
      setSubmissionStatus('Error creating account. Please try again.');
      setSubmissionError(true);
    } finally {
      setIsSubmitting(false);
    }
  };
  const fundingSources = [
    'employment_income', 'investments', 'inheritance', 
    'business_income', 'savings', 'family'
  ];
  return (
    <FormContainer>
      <FormTitle>Create Your Alpaca Account</FormTitle>
      <form onSubmit={handleSubmit}>
        <Section>
          <SectionTitle>Contact Information</SectionTitle>
          <FormGroup>
            <Label htmlFor="email_address">Email Address</Label>
            <Input
              type="email"
              id="email_address"
              name="email_address"
              value={formData.contact.email_address}
              onChange={handleContactChange}
              error={!!errors.email_address}
            />
            {errors.email_address && <ErrorText>{errors.email_address}</ErrorText>}
          </FormGroup>
          <FormGroup>
            <Label htmlFor="phone_number">Phone Number</Label>
            <Input
              type="tel"
              id="phone_number"
              name="phone_number"
              value={formData.contact.phone_number}
              onChange={handleContactChange}
              error={!!errors.phone_number}
            />
            {errors.phone_number && <ErrorText>{errors.phone_number}</ErrorText>}
          </FormGroup>
          <FormGroup>
            <Label htmlFor="street_address">Street Address</Label>
            <Input
              type="text"
              id="street_address"
              name="street_address"
              value={formData.contact.street_address[0]}
              onChange={handleContactChange}
              error={!!errors.street_address}
            />
            {errors.street_address && <ErrorText>{errors.street_address}</ErrorText>}
          </FormGroup>
          <FormRow>
            <FormGroup>
              <Label htmlFor="city">City</Label>
              <Input
                type="text"
                id="city"
                name="city"
                value={formData.contact.city}
                onChange={handleContactChange}
                error={!!errors.city}
              />
              {errors.city && <ErrorText>{errors.city}</ErrorText>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="state">State</Label>
              <Input
                type="text"
                id="state"
                name="state"
                value={formData.contact.state}
                onChange={handleContactChange}
                error={!!errors.state}
              />
              {errors.state && <ErrorText>{errors.state}</ErrorText>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="postal_code">Postal Code</Label>
              <Input
                type="text"
                id="postal_code"
                name="postal_code"
                value={formData.contact.postal_code}
                onChange={handleContactChange}
                error={!!errors.postal_code}
              />
              {errors.postal_code && <ErrorText>{errors.postal_code}</ErrorText>}
            </FormGroup>
          </FormRow>
          <FormGroup>
            <Label htmlFor="country">Country</Label>
            <Select
              id="country"
              name="country"
              value={formData.contact.country}
              onChange={handleContactChange}
            >
              <option value="USA">United States</option>
              <option value="CAN">Canada</option>
              <option value="GBR">United Kingdom</option>
              {/* {/ Add more countries as needed /} */}
            </Select>
          </FormGroup>
        </Section>
        <Section>
          <SectionTitle>Identity Information</SectionTitle>
          <FormRow>
            <FormGroup>
              <Label htmlFor="given_name">First Name</Label>
              <Input
                type="text"
                id="given_name"
                name="given_name"
                value={formData.identity.given_name}
                onChange={handleIdentityChange}
                error={!!errors.given_name}
              />
              {errors.given_name && <ErrorText>{errors.given_name}</ErrorText>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="family_name">Last Name*</Label>
              <Input
                type="text"
                id="family_name"
                name="family_name"
                value={formData.identity.family_name}
                onChange={handleIdentityChange}
                error={!!errors.family_name}
              />
              {errors.family_name && <ErrorText>{errors.family_name}</ErrorText>}
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label htmlFor="date_of_birth">Date of Birth*</Label>
            <Input
              type="date"
              id="date_of_birth"
              name="date_of_birth"
              value={formData.identity.date_of_birth}
              onChange={handleIdentityChange}
              error={!!errors.date_of_birth}
            />
            {errors.date_of_birth && <ErrorText>{errors.date_of_birth}</ErrorText>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="tax_id">Tax ID (SSN)*</Label>
            <Input
              type="text"
              id="tax_id"
              name="tax_id"
              value={formData.identity.tax_id}
              onChange={handleIdentityChange}
              error={!!errors.tax_id}
            />
            {errors.tax_id && <ErrorText>{errors.tax_id}</ErrorText>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="tax_id_type">Tax ID Type*</Label>
            <Select
              id="tax_id_type"
              name="tax_id_type"
              value={formData.identity.tax_id_type}
              onChange={handleIdentityChange}
            >
              <option value="USA_SSN">USA SSN</option>
              <option value="USA_ITIN">USA ITIN</option>
              {/* Add more tax ID types as needed */}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="funding_source">Primary Funding Source*</Label>
            <Select
              id="funding_source"
              name="funding_source"
              value={formData.identity.funding_source[0]}
              onChange={handleIdentityChange}
            >
              {fundingSources.map(source => (
                <option key={source} value={source}>
                  {source.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </option>
              ))}
            </Select>
          </FormGroup>
        </Section>

        <Section>
          <SectionTitle>Disclosures</SectionTitle>
          <CheckboxGroup>
            <Checkbox
              id="is_control_person"
              name="is_control_person"
              checked={formData.disclosures.is_control_person}
              onChange={handleDisclosureChange}
            />
            <CheckboxLabel htmlFor="is_control_person">
              I am a control person of a publicly traded company
            </CheckboxLabel>
          </CheckboxGroup>

          <CheckboxGroup>
            <Checkbox
              id="is_affiliated_exchange_or_finra"
              name="is_affiliated_exchange_or_finra"
              checked={formData.disclosures.is_affiliated_exchange_or_finra}
              onChange={handleDisclosureChange}
            />
            <CheckboxLabel htmlFor="is_affiliated_exchange_or_finra">
              I am affiliated with a broker-dealer, exchange, or FINRA
            </CheckboxLabel>
          </CheckboxGroup>

          <CheckboxGroup>
            <Checkbox
              id="is_politically_exposed"
              name="is_politically_exposed"
              checked={formData.disclosures.is_politically_exposed}
              onChange={handleDisclosureChange}
            />
            <CheckboxLabel htmlFor="is_politically_exposed">
              I am a politically exposed person
            </CheckboxLabel>
          </CheckboxGroup>

          <CheckboxGroup>
            <Checkbox
              id="immediate_family_exposed"
              name="immediate_family_exposed"
              checked={formData.disclosures.immediate_family_exposed}
              onChange={handleDisclosureChange}
            />
            <CheckboxLabel htmlFor="immediate_family_exposed">
              I have an immediate family member who is a politically exposed person
            </CheckboxLabel>
          </CheckboxGroup>
        </Section>

        <Section>
          <SectionTitle>Agreements</SectionTitle>
          <CheckboxGroup>
            <Checkbox
              id="customer_agreement"
              name="customer_agreement"
              checked={formData.agreements.customer_agreement}
              onChange={handleAgreementChange}
              required
            />
            <CheckboxLabel htmlFor="customer_agreement">
              I agree to the <a href="#" target="_blank" rel="noopener noreferrer">Customer Agreement</a>*
            </CheckboxLabel>
          </CheckboxGroup>
          {errors.customer_agreement && <ErrorText>{errors.customer_agreement}</ErrorText>}

          <CheckboxGroup>
            <Checkbox
              id="margin_agreement"
              name="margin_agreement"
              checked={formData.agreements.margin_agreement}
              onChange={handleAgreementChange}
            />
            <CheckboxLabel htmlFor="margin_agreement">
              I agree to the <a href="#" target="_blank" rel="noopener noreferrer">Margin Agreement</a>
            </CheckboxLabel>
          </CheckboxGroup>

          <CheckboxGroup>
            <Checkbox
              id="account_agreement"
              name="account_agreement"
              checked={formData.agreements.account_agreement}
              onChange={handleAgreementChange}
              required
            />
            <CheckboxLabel htmlFor="account_agreement">
              I agree to the <a href="#" target="_blank" rel="noopener noreferrer">Account Agreement</a>*
            </CheckboxLabel>
          </CheckboxGroup>
          {errors.account_agreement && <ErrorText>{errors.account_agreement}</ErrorText>}

          <CheckboxGroup>
            <Checkbox
              id="crypto_agreement"
              name="crypto_agreement"
              checked={formData.agreements.crypto_agreement}
              onChange={handleAgreementChange}
            />
            <CheckboxLabel htmlFor="crypto_agreement">
              I agree to the <a href="#" target="_blank" rel="noopener noreferrer">Cryptocurrency Agreement</a>
            </CheckboxLabel>
          </CheckboxGroup>
        </Section>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </SubmitButton>

        {submissionStatus && (
          <StatusMessage isError={submissionError}>
            {submissionStatus}
          </StatusMessage>
        )}
      </form>
    </FormContainer>
  );
};

export default AccountCreationForm;