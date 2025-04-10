import { useState } from "react";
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
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KycFormData } from "@/types/kyc";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";

const formSchema = z.object({
  contact: z.object({
    email_address: z.string().email(),
    phone_number: z.string().min(10),
    street_address: z.array(z.string()).min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    postal_code: z.string().min(5),
    country: z.string().min(2),
  }),
  identity: z.object({
    given_name: z.string().min(1),
    family_name: z.string().min(1),
    date_of_birth: z.string(),
    tax_id: z.string().min(9),
    tax_id_type: z.string(),
    country_of_citizenship: z.string().min(2),
    country_of_birth: z.string().min(2),
    country_of_tax_residence: z.string().min(2),
    funding_source: z.array(z.string()).min(1),
  }),
  disclosures: z.object({
    is_control_person: z.boolean(),
    is_affiliated_exchange_or_finra: z.boolean(),
    is_politically_exposed: z.boolean(),
    immediate_family_exposed: z.boolean(),
  }),
  agreements: z.array(
    z.object({
      agreement: z.string(),
      signed_at: z.string(),
      ip_address: z.string(),
    })
  ),
  suitability: z.object({
    annual_income: z.string(),
    liquid_net_worth: z.string(),
    total_net_worth: z.string(),
    risk_tolerance: z.string(),
    investment_objectives: z.array(z.string()),
    investment_experience: z.object({
      stocks: z.string(),
      bonds: z.string(),
      options: z.string(),
      cryptocurrencies: z.string(),
    }),
    time_horizon: z.string(),
    liquidity_needs: z.string(),
  }),
  trading_profile: z.object({
    trading_frequency: z.string(),
    preferred_strategies: z.array(z.string()),
    max_position_size: z.number().min(0),
    stop_loss_percentage: z.number().min(0).max(100),
    risk_management_level: z.string(),
  }),
});

export function KycForm() {
  const [activeTab, setActiveTab] = useState("contact");
  const { currentUser } = useAuth();

  const form = useForm<KycFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact: {
        email_address: currentUser?.email || "",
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
        funding_source: [],
      },
      disclosures: {
        is_control_person: false,
        is_affiliated_exchange_or_finra: false,
        is_politically_exposed: false,
        immediate_family_exposed: false,
      },
      agreements: [],
      suitability: {
        annual_income: "",
        liquid_net_worth: "",
        total_net_worth: "",
        risk_tolerance: "",
        investment_objectives: [],
        investment_experience: {
          stocks: "",
          bonds: "",
          options: "",
          cryptocurrencies: "",
        },
        time_horizon: "",
        liquidity_needs: "",
      },
      trading_profile: {
        trading_frequency: "",
        preferred_strategies: [],
        max_position_size: 0,
        stop_loss_percentage: 15,
        risk_management_level: "conservative",
      },
    },
  });

  async function onSubmit(data: KycFormData) {
    try {
      const response = await fetch("http://localhost:3001/account/submitKyc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit KYC information");
      }

      toast("KYC Submitted", {
        description:
          "Your KYC information has been submitted successfully. We will review it shortly.",
      });
    } catch (error) {
      console.error(error);
      toast("Error", {
        description: "Failed to submit KYC information. Please try again.",
      });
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
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="contact">Contact</TabsTrigger>
                <TabsTrigger value="identity">Identity</TabsTrigger>
                <TabsTrigger value="disclosures">Disclosures</TabsTrigger>
                <TabsTrigger value="suitability">Suitability</TabsTrigger>
                <TabsTrigger value="trading">Trading</TabsTrigger>
              </TabsList>

              <TabsContent value="contact">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="contact.email_address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Add other contact fields */}
                </div>
              </TabsContent>

              <TabsContent value="identity">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="identity.given_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Add other identity fields */}
                </div>
              </TabsContent>

              <TabsContent value="disclosures">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="disclosures.is_control_person"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Are you a control person of a publicly traded
                            company?
                          </FormLabel>
                          <FormDescription>
                            This includes directors, officers, or 10%
                            stakeholders.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                  {/* Add other disclosure fields */}
                </div>
              </TabsContent>

              {/* Add Suitability and Trading Profile tabs */}
            </Tabs>

            <CardFooter className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const tabs = [
                    "contact",
                    "identity",
                    "disclosures",
                    "suitability",
                    "trading",
                  ];
                  const currentIndex = tabs.indexOf(activeTab);
                  if (currentIndex > 0) {
                    setActiveTab(tabs[currentIndex - 1]);
                  }
                }}
                disabled={activeTab === "contact"}
              >
                Previous
              </Button>
              <Button
                type={activeTab === "trading" ? "submit" : "button"}
                onClick={() => {
                  if (activeTab !== "trading") {
                    const tabs = [
                      "contact",
                      "identity",
                      "disclosures",
                      "suitability",
                      "trading",
                    ];
                    const currentIndex = tabs.indexOf(activeTab);
                    setActiveTab(tabs[currentIndex + 1]);
                  }
                }}
              >
                {activeTab === "trading" ? "Submit" : "Next"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
