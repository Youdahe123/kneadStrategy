import { useFormContext } from "react-hook-form";
import { KycFormData } from "@/types/kyc";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function IdentitySection() {
  const form = useFormContext<KycFormData>();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        <FormField
          control={form.control}
          name="identity.family_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.middle_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Middle Name (Optional)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.date_of_birth"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date of Birth</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.tax_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tax ID</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.tax_id_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tax ID Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tax ID type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="USA_SSN">SSN</SelectItem>
                  <SelectItem value="USA_EIN">EIN</SelectItem>
                  <SelectItem value="USA_ITIN">ITIN</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.country_of_citizenship"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country of Citizenship</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.country_of_birth"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country of Birth</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.country_of_tax_residence"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country of Tax Residence</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.funding_source"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Funding Source</FormLabel>
              <Select
                onValueChange={(value) => {
                  const currentValue = field.value || [];
                  if (currentValue.includes(value)) {
                    field.onChange(currentValue.filter((v) => v !== value));
                  } else {
                    field.onChange([...currentValue, value]);
                  }
                }}
                value={field.value?.[0] || ""}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select funding source" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="employment_income">
                    Employment Income
                  </SelectItem>
                  <SelectItem value="investments">Investments</SelectItem>
                  <SelectItem value="inheritance">Inheritance</SelectItem>
                  <SelectItem value="business_income">
                    Business Income
                  </SelectItem>
                  <SelectItem value="savings">Savings</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                </SelectContent>
              </Select>
              <div className="mt-2 flex flex-wrap gap-2">
                {field.value?.map((source) => (
                  <div
                    key={source}
                    className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-sm"
                  >
                    <span>{source.replace("_", " ")}</span>
                    <button
                      type="button"
                      onClick={() => {
                        field.onChange(field.value.filter((v) => v !== source));
                      }}
                      className="ml-1 text-primary hover:text-primary/80"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.liquidity_needs"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Liquidity Needs</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select liquidity needs" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="very_important">Very Important</SelectItem>
                  <SelectItem value="important">Important</SelectItem>
                  <SelectItem value="somewhat_important">
                    Somewhat Important
                  </SelectItem>
                  <SelectItem value="does_not_matter">
                    Does Not Matter
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.investment_experience_with_stocks"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Investment Experience with Stocks</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment experience" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="1_to_5_years">1-5 Years</SelectItem>
                  <SelectItem value="over_5_years">Over 5 Years</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.investment_experience_with_options"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Investment Experience with Options</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment experience" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="1_to_5_years">1-5 Years</SelectItem>
                  <SelectItem value="over_5_years">Over 5 Years</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.risk_tolerance"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Risk Tolerance</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select risk tolerance" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="significant_risk">
                    Significant Risk
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.investment_objective"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Investment Objective</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment objective" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="generate_income">
                    Generate Income
                  </SelectItem>
                  <SelectItem value="preserve_wealth">
                    Preserve Wealth
                  </SelectItem>
                  <SelectItem value="market_speculation">
                    Market Speculation
                  </SelectItem>
                  <SelectItem value="growth">Growth</SelectItem>
                  <SelectItem value="balance_preserve_wealth_with_growth">
                    Balance Preserve Wealth with Growth
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.investment_time_horizon"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Investment Time Horizon</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment time horizon" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="less_than_1_year">
                    Less than 1 year
                  </SelectItem>
                  <SelectItem value="1_to_2_years">1-2 years</SelectItem>
                  <SelectItem value="3_to_5_years">3-5 years</SelectItem>
                  <SelectItem value="6_to_10_years">6-10 years</SelectItem>
                  <SelectItem value="more_than_10_years">
                    More than 10 years
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.annual_income_min"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Annual Income (Min)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.annual_income_max"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Annual Income (Max)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.liquid_net_worth_min"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Liquid Net Worth (Min)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.liquid_net_worth_max"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Liquid Net Worth (Max)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.total_net_worth_min"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Total Net Worth (Min)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.total_net_worth_max"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Total Net Worth (Max)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.visa_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Visa Type (Optional)</FormLabel>
              <Select onValueChange={field.onChange} value={field.value || ""}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select visa type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="E1">E1</SelectItem>
                  <SelectItem value="E2">E2</SelectItem>
                  <SelectItem value="E3">E3</SelectItem>
                  <SelectItem value="F1">F1</SelectItem>
                  <SelectItem value="H1B">H1B</SelectItem>
                  <SelectItem value="TN1">TN1</SelectItem>
                  <SelectItem value="O1">O1</SelectItem>
                  <SelectItem value="J1">J1</SelectItem>
                  <SelectItem value="L1">L1</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                  <SelectItem value="B2">B2</SelectItem>
                  <SelectItem value="DACA">DACA</SelectItem>
                  <SelectItem value="G4">G4</SelectItem>
                  <SelectItem value="OTHER">OTHER</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.visa_expiration_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Visa Expiration Date (Optional)</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.date_of_departure_from_usa"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date of Departure from USA (Optional)</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.permanent_resident"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Permanent Resident</FormLabel>
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.marital_status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Marital Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select marital status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="SINGLE">Single</SelectItem>
                  <SelectItem value="MARRIED">Married</SelectItem>
                  <SelectItem value="DIVORCED">Divorced</SelectItem>
                  <SelectItem value="WIDOWED">Widowed</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="identity.number_of_dependents"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Dependents</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
