import { BacktestMetrics as BacktestMetricsType } from "../types/BacktestingTypes";
import { Card } from "@/components/ui/card";

interface BacktestMetricsProps {
  metrics: BacktestMetricsType;
}

export default function BacktestMetrics({ metrics }: BacktestMetricsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      <MetricCard
        title="Cumulative Return"
        value={`+${metrics.cumulativeReturn}%`}
        benchmark={`+${metrics.benchmarkCumulativeReturn}% benchmark`}
        performance={
          metrics.cumulativeReturn > metrics.benchmarkCumulativeReturn
            ? "positive"
            : "negative"
        }
        percentage={Math.min(
          100,
          Math.round(
            (metrics.cumulativeReturn /
              (metrics.benchmarkCumulativeReturn * 1.5)) *
              100
          )
        )}
      />

      <MetricCard
        title="Annualized Return"
        value={`+${metrics.annualizedReturn}%`}
        benchmark={`+${metrics.benchmarkAnnualizedReturn}% benchmark`}
        performance={
          metrics.annualizedReturn > metrics.benchmarkAnnualizedReturn
            ? "positive"
            : "negative"
        }
        percentage={Math.min(
          100,
          Math.round(
            (metrics.annualizedReturn /
              (metrics.benchmarkAnnualizedReturn * 1.5)) *
              100
          )
        )}
      />

      <MetricCard
        title="Sharpe Ratio"
        value={metrics.sharpeRatio.toFixed(2)}
        benchmark={`${metrics.benchmarkSharpeRatio.toFixed(2)} benchmark`}
        performance={
          metrics.sharpeRatio > metrics.benchmarkSharpeRatio
            ? "positive"
            : "negative"
        }
        percentage={Math.min(
          100,
          Math.round(
            (metrics.sharpeRatio / (metrics.benchmarkSharpeRatio * 1.5)) * 100
          )
        )}
      />

      <MetricCard
        title="Max Drawdown"
        value={`${metrics.maxDrawdown}%`}
        benchmark={`${metrics.benchmarkMaxDrawdown}% benchmark`}
        performance={
          metrics.maxDrawdown > metrics.benchmarkMaxDrawdown
            ? "negative"
            : "positive"
        }
        percentage={Math.min(
          100,
          Math.round(
            (Math.abs(metrics.maxDrawdown) /
              Math.abs(metrics.benchmarkMaxDrawdown)) *
              100
          )
        )}
      />
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  benchmark: string;
  performance: "positive" | "negative";
  percentage: number;
}

function MetricCard({
  title,
  value,
  benchmark,
  performance,
  percentage,
}: MetricCardProps) {
  return (
    <Card className="bg-card text-card-foreground">
      <div className="p-4">
        <div className="pb-2">
          <div className="text-sm font-medium">{title}</div>
        </div>
        <div
          className={`text-2xl font-bold ${performance === "positive" ? "text-green-600 dark:text-green-500" : "text-amber-500"}`}
        >
          {value}
        </div>
        <p className="text-xs text-muted-foreground m-0">vs. {benchmark}</p>
        <div className="mt-4 h-1 w-full rounded-full bg-muted">
          <div
            className={`h-full rounded-full ${performance === "positive" ? "bg-emerald-500" : "bg-amber-500"}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
