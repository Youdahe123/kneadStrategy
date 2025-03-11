import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, LineChart } from "lucide-react";
import styled from "styled-components";

const Container = styled.div`
  display: grid;
  gap: 1.5rem;
  background-color: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.text};
  padding: 1.5rem;
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.025em;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StyledSelectTrigger = styled(SelectTrigger)`
  width: 180px;
`;

const ChartContainer = styled.div`
  height: 400px;
  border: 1px dashed ${({ theme }) => theme.borderColor};
  border-radius: 0.375rem;
  padding: 1rem;
`;

const ChartInnerContainer = styled.div`
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
`;

const ChartPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
`;

const CardGrid4 = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StyledCardHeader = styled(CardHeader)`
  padding-bottom: 0.5rem;
`;

const SmallCardTitle = styled(CardTitle)`
  font-size: 0.875rem;
  font-weight: 500;
`;

const MetricValue = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.greenText};
`;

const MetricDescription = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.muted};
  margin: 0;
`;

const ProgressBarContainer = styled.div`
  margin-top: 1rem;
  height: 0.25rem;
  width: 100%;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.borderColor};
`;

const ProgressBarFill = styled.div<{ width: string; color: string }>`
  height: 100%;
  width: ${({ width }) => width};
  border-radius: 9999px;
  background-color: ${({ color }) => color};
`;

const CardGrid2 = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ChartContainerSmall = styled.div`
  height: 300px;
  border: 1px dashed ${({ theme }) => theme.borderColor};
  border-radius: 0.375rem;
  padding: 1rem;
`;

const RiskAnalysisContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const RiskGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
`;

const RiskItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const RiskLabel = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin: 0;
`;

const RiskValueRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const RiskValue = styled.span`
  font-size: 1.25rem;
  font-weight: bold;
  color: ${({ theme }) => theme.text};
`;

const RiskDescription = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.muted};
`;

const RiskAssessmentContainer = styled.div`
  border-radius: 0.375rem;
  background-color: ${({ theme }) => theme.borderColor};
  padding: 1rem;
`;

const RiskAssessmentTitle = styled.h4`
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin: 0;
`;

const RiskAssessmentText = styled.p`
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.muted};
`;

export default function BacktestingModule() {
  return (
    <Container>
      <HeaderRow>
        <Title>Backtesting Results</Title>
        <HeaderActions>
          <Select defaultValue="5y">
            <StyledSelectTrigger>
              <SelectValue placeholder="Time Period" />
            </StyledSelectTrigger>
            <SelectContent>
              <SelectItem value="1y">1 Year</SelectItem>
              <SelectItem value="3y">3 Years</SelectItem>
              <SelectItem value="5y">5 Years</SelectItem>
              <SelectItem value="10y">10 Years</SelectItem>
              <SelectItem value="max">Max</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export</Button>
          <Button>Run New Test</Button>
        </HeaderActions>
      </HeaderRow>
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>
            Historical performance against benchmark (S&P 500)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer>
            <ChartInnerContainer>
              <ChartPlaceholder>
                <LineChart size={32} color="#6b7280" />
                <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>Performance Chart</h3>
                <p>Your strategy performance chart will appear here</p>
              </ChartPlaceholder>
            </ChartInnerContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <CardGrid4>
        <Card>
          <StyledCardHeader>
            <SmallCardTitle>Cumulative Return</SmallCardTitle>
          </StyledCardHeader>
          <CardContent>
            <MetricValue>+68.5%</MetricValue>
            <MetricDescription>vs. +54.2% benchmark</MetricDescription>
            <ProgressBarContainer>
              <ProgressBarFill width="68.5%" color="#10b981" />
            </ProgressBarContainer>
          </CardContent>
        </Card>
        <Card>
          <StyledCardHeader>
            <SmallCardTitle>Annualized Return</SmallCardTitle>
          </StyledCardHeader>
          <CardContent>
            <MetricValue>+12.4%</MetricValue>
            <MetricDescription>vs. +10.1% benchmark</MetricDescription>
            <ProgressBarContainer>
              <ProgressBarFill width="62%" color="#10b981" />
            </ProgressBarContainer>
          </CardContent>
        </Card>
        <Card>
          <StyledCardHeader>
            <SmallCardTitle>Sharpe Ratio</SmallCardTitle>
          </StyledCardHeader>
          <CardContent>
            <MetricValue>1.85</MetricValue>
            <MetricDescription>vs. 1.42 benchmark</MetricDescription>
            <ProgressBarContainer>
              <ProgressBarFill width="75%" color="#10b981" />
            </ProgressBarContainer>
          </CardContent>
        </Card>
        <Card>
          <StyledCardHeader>
            <SmallCardTitle>Max Drawdown</SmallCardTitle>
          </StyledCardHeader>
          <CardContent>
            <MetricValue>-18.2%</MetricValue>
            <MetricDescription>vs. -22.5% benchmark</MetricDescription>
            <ProgressBarContainer>
              <ProgressBarFill width="45%" color="#f59e0b" />
            </ProgressBarContainer>
          </CardContent>
        </Card>
      </CardGrid4>
      <CardGrid2>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Returns (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainerSmall>
              <ChartInnerContainer>
                <ChartPlaceholder>
                  <BarChart3 size={32} color="#6b7280" />
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                    Monthly Returns Chart
                  </h3>
                  <p>Monthly returns visualization will appear here</p>
                </ChartPlaceholder>
              </ChartInnerContainer>
            </ChartContainerSmall>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <RiskAnalysisContent>
              <RiskGrid>
                <RiskItem>
                  <RiskLabel>Beta</RiskLabel>
                  <RiskValueRow>
                    <RiskValue>0.92</RiskValue>
                    <RiskDescription>Lower volatility than market</RiskDescription>
                  </RiskValueRow>
                </RiskItem>
                <RiskItem>
                  <RiskLabel>Alpha</RiskLabel>
                  <RiskValueRow>
                    <RiskValue>2.3%</RiskValue>
                    <RiskDescription>Outperformance vs. benchmark</RiskDescription>
                  </RiskValueRow>
                </RiskItem>
                <RiskItem>
                  <RiskLabel>Standard Deviation</RiskLabel>
                  <RiskValueRow>
                    <RiskValue>14.2%</RiskValue>
                    <RiskDescription>vs. 15.8% benchmark</RiskDescription>
                  </RiskValueRow>
                </RiskItem>
                <RiskItem>
                  <RiskLabel>Sortino Ratio</RiskLabel>
                  <RiskValueRow>
                    <RiskValue>2.1</RiskValue>
                    <RiskDescription>vs. 1.7 benchmark</RiskDescription>
                  </RiskValueRow>
                </RiskItem>
              </RiskGrid>
              <RiskAssessmentContainer>
                <RiskAssessmentTitle>Risk Assessment</RiskAssessmentTitle>
                <RiskAssessmentText>
                  Your strategy demonstrates better risk-adjusted returns than the benchmark with lower
                  volatility. The positive alpha indicates skill in security selection or market timing.
                </RiskAssessmentText>
              </RiskAssessmentContainer>
            </RiskAnalysisContent>
          </CardContent>
        </Card>
      </CardGrid2>
    </Container>
  );
}