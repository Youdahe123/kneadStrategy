import { useFormContext } from "react-hook-form";
import { KycFormData } from "@/types/kyc";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export function TradingProfileSection() {
  const form = useFormContext<KycFormData>();

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="trading_profile.trading_frequency"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Trading Frequency</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select trading frequency</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="trading_profile.preferred_strategies"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Preferred Strategies</FormLabel>
            <FormControl>
              <div className="space-y-2">
                <Checkbox
                  checked={field.value.includes("long_term")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "long_term"]
                      : field.value.filter((v) => v !== "long_term");
                    field.onChange(newValue);
                  }}
                >
                  Long-term Investing
                </Checkbox>
                <Checkbox
                  checked={field.value.includes("dividend_growth")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "dividend_growth"]
                      : field.value.filter((v) => v !== "dividend_growth");
                    field.onChange(newValue);
                  }}
                >
                  Dividend Growth
                </Checkbox>
                <Checkbox
                  checked={field.value.includes("value_investing")}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...field.value, "value_investing"]
                      : field.value.filter((v) => v !== "value_investing");
                    field.onChange(newValue);
                  }}
                >
                  Value Investing
                </Checkbox>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="trading_profile.max_position_size"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Maximum Position Size ($)</FormLabel>
            <FormControl>
              <Input {...field} type="number" min="0" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="trading_profile.stop_loss_percentage"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Stop Loss Percentage (%)</FormLabel>
            <FormControl>
              <Input {...field} type="number" min="0" max="100" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="trading_profile.risk_management_level"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Risk Management Level</FormLabel>
            <FormControl>
              <select {...field} className="w-full p-2 border rounded">
                <option value="">Select risk management level</option>
                <option value="conservative">Conservative</option>
                <option value="moderate">Moderate</option>
                <option value="aggressive">Aggressive</option>
              </select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
