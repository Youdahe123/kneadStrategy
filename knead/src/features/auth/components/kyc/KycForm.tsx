import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { KycFormData } from "@/types/kyc";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ContactSection } from "./sections/ContactSection";
import { IdentitySection } from "./sections/IdentitySection";
import { DisclosuresSection } from "./sections/DisclosuresSection";
import { ReviewSection } from "./sections/ReviewSection";
import { useNavigate } from "@tanstack/react-router";
import { useAuth0 } from "@auth0/auth0-react";

const formSchema = z.object({
  contact: z.object({
    email_address: z.string().email("Invalid email address"),
    phone_number: z.string().min(10, "Phone number must be at least 10 digits"),
    street_address: z
      .array(z.string().min(1, "Street address is required"))
      .min(1, "At least one street address is required")
      .max(3, "Maximum 3 address lines allowed"),
    unit: z.string().optional(),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    country: z.string().min(2, "Country is required"),
    postal_code: z.string().min(5, "Postal code must be at least 5 characters"),
  }),
  identity: z.object({
    given_name: z.string().min(1, "First name is required"),
    family_name: z.string().min(1, "Last name is required"),
    middle_name: z.string().optional(),
    date_of_birth: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
    tax_id: z.string().min(9, "Tax ID must be at least 9 characters"),
    tax_id_type: z.string().min(1, "Tax ID type is required"),
    country_of_citizenship: z
      .string()
      .min(2, "Country of citizenship is required"),
    country_of_birth: z.string().min(2, "Country of birth is required"),
    country_of_tax_residence: z
      .string()
      .min(2, "Country of tax residence is required"),
    funding_source: z
      .array(z.string())
      .min(1, "At least one funding source is required"),
    liquidity_needs: z.string().min(1, "Liquidity needs is required"),
    investment_experience_with_stocks: z.string().min(1, "Required"),
    investment_experience_with_options: z.string().min(1, "Required"),
    risk_tolerance: z.string().min(1, "Risk tolerance is required"),
    investment_objective: z.string().min(1, "Investment objective is required"),
    investment_time_horizon: z
      .string()
      .min(1, "Investment time horizon is required"),
    annual_income_min: z.number().min(0, "Annual income minimum is required"),
    annual_income_max: z.number().min(0, "Annual income maximum is required"),
    liquid_net_worth_min: z
      .number()
      .min(0, "Liquid net worth minimum is required"),
    liquid_net_worth_max: z
      .number()
      .min(0, "Liquid net worth maximum is required"),
    total_net_worth_min: z
      .number()
      .min(0, "Total net worth minimum is required"),
    total_net_worth_max: z
      .number()
      .min(0, "Total net worth maximum is required"),
    visa_type: z.string().optional(),
    visa_expiration_date: z.string().optional(),
    date_of_departure_from_usa: z.string().optional(),
    permanent_resident: z.boolean().optional(),
    marital_status: z.string().optional(),
    number_of_dependents: z.number().min(0).optional(),
  }),
  disclosures: z.object({
    employment_status: z.string().min(1, "Employment status is required"),
    employer_name: z.string().optional(),
    employer_address: z.string().optional(),
    employment_position: z.string().optional(),
    is_control_person: z.boolean(),
    is_affiliated_exchange_or_finra: z.boolean(),
    is_politically_exposed: z.boolean(),
    immediate_family_exposed: z.boolean(),
    context: z
      .array(
        z.object({
          context_type: z.string(),
          company_name: z.string(),
          company_street_address: z.string(),
          company_city: z.string(),
          company_state: z.string(),
          company_country: z.string(),
          company_compliance_email: z.string(),
          given_name: z.string(),
          family_name: z.string(),
        })
      )
      .optional(),
  }),
  agreements: z.array(
    z.object({
      agreement: z.string(),
      signed_at: z.string(),
      ip_address: z.string(),
      revision: z.string().optional(),
    })
  ),
});

const steps = [
  { id: "contact", title: "Contact Information" },
  { id: "identity", title: "Identity" },
  { id: "disclosures", title: "Disclosures" },
  { id: "review", title: "Review" },
];

export default function KycForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(undefined!);
  const navigate = useNavigate();
  const { user } = useAuth0();

  const form = useForm<KycFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact: {
        email_address: user?.email || "",
        phone_number: "",
        street_address: [""],
        unit: "",
        city: "",
        state: "",
        country: "USA",
        postal_code: "",
      },
      identity: {
        given_name: "",
        family_name: "",
        middle_name: "",
        date_of_birth: "",
        tax_id: "",
        tax_id_type: "USA_SSN",
        country_of_citizenship: "USA",
        country_of_birth: "USA",
        country_of_tax_residence: "USA",
        funding_source: ["employment_income"],
        liquidity_needs: "very_important",
        investment_experience_with_stocks: "none",
        investment_experience_with_options: "none",
        risk_tolerance: "conservative",
        investment_objective: "growth",
        investment_time_horizon: "3_to_5_years",
        annual_income_min: 0,
        annual_income_max: 0,
        liquid_net_worth_min: 0,
        liquid_net_worth_max: 0,
        total_net_worth_min: 0,
        total_net_worth_max: 0,
        visa_type: "",
        visa_expiration_date: "",
        date_of_departure_from_usa: "",
        permanent_resident: false,
        marital_status: "SINGLE",
        number_of_dependents: 0,
      },
      disclosures: {
        employment_status: "employed",
        employer_name: "",
        employer_address: "",
        employment_position: "",
        is_control_person: false,
        is_affiliated_exchange_or_finra: false,
        is_politically_exposed: false,
        immediate_family_exposed: false,
        context: [],
      },
      agreements: [
        {
          agreement: "account_agreement",
          signed_at: new Date().toISOString(),
          ip_address: "127.0.0.1",
        },
        {
          agreement: "margin_agreement",
          signed_at: new Date().toISOString(),
          ip_address: "127.0.0.1",
        },
        {
          agreement: "customer_agreement",
          signed_at: new Date().toISOString(),
          ip_address: "127.0.0.1",
        },
      ],
    },
  });

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      // Get the fields for the current step
      const currentStepFields = {
        contact: [
          "contact.email_address",
          "contact.phone_number",
          "contact.street_address",
          "contact.city",
          "contact.state",
          "contact.country",
          "contact.postal_code",
        ],
        identity: [
          "identity.given_name",
          "identity.family_name",
          "identity.date_of_birth",
          "identity.tax_id",
          "identity.tax_id_type",
          "identity.country_of_citizenship",
          "identity.country_of_birth",
          "identity.country_of_tax_residence",
          "identity.funding_source",
          "identity.liquidity_needs",
          "identity.investment_experience",
          "identity.risk_tolerance",
          "identity.investment_objective",
          "identity.investment_time_horizon",
          "identity.annual_income_min",
          "identity.annual_income_max",
          "identity.liquid_net_worth_min",
          "identity.liquid_net_worth_max",
          "identity.total_net_worth_min",
          "identity.total_net_worth_max",
        ],
        disclosures: [
          "disclosures.employment_status",
          "disclosures.is_control_person",
          "disclosures.is_affiliated_exchange_or_finra",
          "disclosures.is_politically_exposed",
          "disclosures.immediate_family_exposed",
        ],
      }[steps[currentStep].id];

      if (currentStepFields) {
        // Trigger validation for current step fields
        const result = await form.trigger(
          currentStepFields as (keyof KycFormData)[]
        );
        if (!result) {
          // If validation fails, show error message
          const errors = form.formState.errors;
          const errorMessages = Object.entries(errors)
            .filter(([key]) => currentStepFields.includes(key))
            .map(([, error]) => error.message)
            .filter(Boolean);

          if (errorMessages.length > 0) {
            setError(errorMessages.join("\n"));
            return;
          }
        }
      }

      // If validation passes, move to next step
      setCurrentStep(currentStep + 1);
      setError(null);
    }
  };

  async function onSubmit(data: KycFormData) {
    setIsSubmitting(true);
    setError(null);

    try {
      // Format dates and prepare data for submission
      const submissionData = {
        ...data,
        identity: {
          ...data.identity,
          date_of_birth: new Date(data.identity.date_of_birth),
          visa_expiration_date: data.identity.visa_expiration_date
            ? new Date(data.identity.visa_expiration_date)
            : undefined,
          date_of_departure_from_usa: data.identity.date_of_departure_from_usa
            ? new Date(data.identity.date_of_departure_from_usa)
            : undefined,
        },
        agreements: [
          {
            agreement: "account_agreement",
            signed_at: new Date(),
            ip_address: "127.0.0.1", // This should be the actual IP address in production
          },
          {
            agreement: "margin_agreement",
            signed_at: new Date(),
            ip_address: "127.0.0.1",
          },
          {
            agreement: "customer_agreement",
            signed_at: new Date(),
            ip_address: "127.0.0.1",
          },
        ],
      };

      const response = await fetch(
        "http://localhost:3001/account/createAccount",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(submissionData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || "Failed to submit KYC information"
        );
      }

      const result = await response.json();
      if (result.status === "SUBMITTED") {
        toast.success("KYC information submitted successfully");
        navigate({ to: "/kyc" });
      } else {
        throw new Error(result.message || "Failed to submit KYC information");
      }
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to submit KYC information"
      );
      toast.error("Failed to submit KYC information");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>KYC Verification</CardTitle>
        <CardDescription>
          Please provide your information for KYC verification. This is required
          to start trading.
        </CardDescription>
        <div className="mt-4">
          <Progress
            ref={progressRef}
            value={(currentStep + 1) * (100 / steps.length)}
            className="h-2"
          />
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  index <= currentStep ? "text-primary" : ""
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    index <= currentStep ? "bg-primary" : "bg-muted"
                  }`}
                />
                <span className="mt-1">{step.title}</span>
              </div>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {currentStep === 0 && <ContactSection />}
            {currentStep === 1 && <IdentitySection />}
            {currentStep === 2 && <DisclosuresSection />}
            {currentStep === 3 && <ReviewSection />}

            <CardFooter className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              {currentStep < 3 ? (
                <Button type="button" onClick={nextStep}>
                  Next
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              )}
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
