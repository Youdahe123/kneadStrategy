import {
  InvestmentGoal,
  RiskTolerance,
  TimeHorizon,
} from "@/features/strategy-builder/types/StrategyTypes";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface StrategyParametersProps {
  name: string;
  investmentGoal: InvestmentGoal | "";
  riskTolerance: RiskTolerance | "";
  timeHorizon: TimeHorizon | "";
  onNameChange: (value: string) => void;
  onInvestmentGoalChange: (value: InvestmentGoal) => void;
  onRiskToleranceChange: (value: RiskTolerance) => void;
  onTimeHorizonChange: (value: TimeHorizon) => void;
  disabled?: boolean;
}

export default function StrategyParameters({
  name,
  investmentGoal,
  riskTolerance,
  timeHorizon,
  onNameChange,
  onInvestmentGoalChange,
  onRiskToleranceChange,
  onTimeHorizonChange,
  disabled = false,
}: StrategyParametersProps) {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Strategy Parameters</CardTitle>
        <CardDescription>
          Define your investment goals and risk preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="strategy-name">Strategy Name</Label>
          <Input
            id="strategy-name"
            placeholder="My Growth Strategy"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            disabled={disabled}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="investment-goal">Investment Goal</Label>
          <Select
            value={investmentGoal}
            onValueChange={(value) =>
              onInvestmentGoalChange(value as InvestmentGoal)
            }
            disabled={disabled}
          >
            <SelectTrigger id="investment-goal">
              <SelectValue placeholder="Select goal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="growth">Long-term Growth</SelectItem>
              <SelectItem value="income">Income Generation</SelectItem>
              <SelectItem value="preservation">Capital Preservation</SelectItem>
              <SelectItem value="speculation">Speculation</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="risk-tolerance">Risk Tolerance</Label>
          <Select
            value={riskTolerance}
            onValueChange={(value) =>
              onRiskToleranceChange(value as RiskTolerance)
            }
            disabled={disabled}
          >
            <SelectTrigger id="risk-tolerance">
              <SelectValue placeholder="Select risk level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="conservative">Conservative</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="aggressive">Aggressive</SelectItem>
              <SelectItem value="very-aggressive">Very Aggressive</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="time-horizon">Time Horizon</Label>
          <Select
            value={timeHorizon}
            onValueChange={(value) => onTimeHorizonChange(value as TimeHorizon)}
            disabled={disabled}
          >
            <SelectTrigger id="time-horizon">
              <SelectValue placeholder="Select time horizon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-2">0-2 years (Short Term)</SelectItem>
              <SelectItem value="3-5">3-5 years (Medium Term)</SelectItem>
              <SelectItem value="5-10">5-10 years (Long Term)</SelectItem>
              <SelectItem value="10+">10+ years (Very Long Term)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
