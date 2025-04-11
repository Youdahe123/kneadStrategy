import { useFormContext } from "react-hook-form";
import { KycFormData } from "@/types/kyc";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";

export function SuitabilitySection() {
  const form = useFormContext<KycFormData>();

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="suitability.annual_income"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Annual Income</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select income range</option>
                <option value="0_to_25000">$0 - $25,000</option>
                <option value="25000_to_50000">$25,000 - $50,000</option>
                <option value="50000_to_100000">$50,000 - $100,000</option>
                <option value="100000_to_250000">$100,000 - $250,000</option>
                <option value="250000_plus">$250,000+</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="suitability.liquid_net_worth"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Liquid Net Worth</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select range</option>
                <option value="0_to_25000">$0 - $25,000</option>
                <option value="25000_to_50000">$25,000 - $50,000</option>
                <option value="50000_to_100000">$50,000 - $100,000</option>
                <option value="100000_to_250000">$100,000 - $250,000</option>
                <option value="250000_plus">$250,000+</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="suitability.total_net_worth"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Total Net Worth</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select range</option>
                <option value="0_to_25000">$0 - $25,000</option>
                <option value="25000_to_50000">$25,000 - $50,000</option>
                <option value="50000_to_100000">$50,000 - $100,000</option>
                <option value="100000_to_250000">$100,000 - $250,000</option>
                <option value="250000_to_500000">$250,000 - $500,000</option>
                <option value="500000_plus">$500,000+</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="suitability.risk_tolerance"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Risk Tolerance</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select risk tolerance</option>
                <option value="conservative">Conservative</option>
                <option value="moderate">Moderate</option>
                <option value="aggressive">Aggressive</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="suitability.investment_objectives"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Investment Objectives</FormLabel>
            <FormControl>
              <div className="space-y-2">
                <Checkbox
                  checked={field.value.includes("growth")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "growth"]
                      : field.value.filter((v) => v !== "growth");
                    field.onChange(newValue);
                  }}
                >
                  Growth
                </Checkbox>
                <Checkbox
                  checked={field.value.includes("income")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "income"]
                      : field.value.filter((v) => v !== "income");
                    field.onChange(newValue);
                  }}
                >
                  Income
                </Checkbox>
                <Checkbox
                  checked={field.value.includes("preservation")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "preservation"]
                      : field.value.filter((v) => v !== "preservation");
                    field.onChange(newValue);
                  }}
                >
                  Capital Preservation
                </Checkbox>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Investment Experience</h3>
        <FormField
          control={form.control}
          name="suitability.investment_experience.stocks"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Stocks</FormLabel>
              <FormControl>
                <select {...field} className="w-full p-2 border rounded">
                  <option value="">Select experience</option>
                  <option value="none">None</option>
                  <option value="0_to_1_year">0-1 year</option>
                  <option value="1_to_5_years">1-5 years</option>
                  <option value="5_to_10_years">5-10 years</option>
                  <option value="10_plus_years">10+ years</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="suitability.investment_experience.bonds"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bonds</FormLabel>
              <FormControl>
                <select {...field} className="w-full p-2 border rounded">
                  <option value="">Select experience</option>
                  <option value="none">None</option>
                  <option value="0_to_1_year">0-1 year</option>
                  <option value="1_to_5_years">1-5 years</option>
                  <option value="5_to_10_years">5-10 years</option>
                  <option value="10_plus_years">10+ years</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="suitability.investment_experience.options"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Options</FormLabel>
              <FormControl>
                <select {...field} className="w-full p-2 border rounded">
                  <option value="">Select experience</option>
                  <option value="none">None</option>
                  <option value="0_to_1_year">0-1 year</option>
                  <option value="1_to_5_years">1-5 years</option>
                  <option value="5_to_10_years">5-10 years</option>
                  <option value="10_plus_years">10+ years</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="suitability.investment_experience.cryptocurrencies"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cryptocurrencies</FormLabel>
              <FormControl>
                <select {...field} className="w-full p-2 border rounded">
                  <option value="">Select experience</option>
                  <option value="none">None</option>
                  <option value="0_to_1_year">0-1 year</option>
                  <option value="1_to_5_years">1-5 years</option>
                  <option value="5_to_10_years">5-10 years</option>
                  <option value="10_plus_years">10+ years</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={form.control}
        name="suitability.time_horizon"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Time Horizon</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select time horizon</option>
                <option value="0_to_1_year">0-1 year</option>
                <option value="1_to_3_years">1-3 years</option>
                <option value="3_to_5_years">3-5 years</option>
                <option value="5_to_10_years">5-10 years</option>
                <option value="10_plus_years">10+ years</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="suitability.liquidity_needs"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Liquidity Needs</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select liquidity needs</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
