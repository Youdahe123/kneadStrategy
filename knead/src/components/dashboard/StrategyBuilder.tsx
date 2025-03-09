import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PieChart } from "lucide-react";
import styled from "styled-components";

const GridContainer = styled.div`
  display: grid;
  gap: 1.5rem;
  background-color: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.text};
  padding: 1.5rem;
`;

const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.025em;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CardGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CardContentStyled = styled(CardContent)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const ChartContainer = styled.div`
  display: flex;
  height: 18.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  border: 1px dashed ${({ theme }) => theme.borderColor};
  padding: 1rem;
`;

const ChartPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
`;

const ChartTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 500;
`;

const ChartDescription = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.muted};
`;

const AllocationItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const AllocationLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ColorDot = styled.div`
  height: 0.75rem;
  width: 0.75rem;
  border-radius: 9999px;
`;

const InsightsContainer = styled.div`
  border-radius: 0.375rem;
  background-color: ${({ theme }) => theme.borderColor};
  padding: 1rem;
`;

const InsightsTitle = styled.h4`
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const InsightsText = styled.p`
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.muted};
`;

export default function StrategyBuilder() {
  return (
    <GridContainer>
      <HeaderSection>
        <Title>AI Strategy Builder</Title>
        <ButtonGroup>
          <Button variant="outline">Save Draft</Button>
          <Button>Run Simulation</Button>
        </ButtonGroup>
      </HeaderSection>
      <CardGrid>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Strategy Parameters</CardTitle>
            <CardDescription>Define your investment goals and risk preferences</CardDescription>
          </CardHeader>
          <CardContentStyled>
            <InputGroup>
              <Label htmlFor="strategy-name">Strategy Name</Label>
              <Input id="strategy-name" placeholder="My Growth Strategy" />
            </InputGroup>
            <InputGroup>
              <Label htmlFor="investment-goal">Investment Goal</Label>
              <Select defaultValue="growth">
                <SelectTrigger>
                  <SelectValue placeholder="Select goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="growth">Long-term Growth</SelectItem>
                  <SelectItem value="income">Income Generation</SelectItem>
                  <SelectItem value="preservation">Capital Preservation</SelectItem>
                  <SelectItem value="speculation">Speculation</SelectItem>
                </SelectContent>
              </Select>
            </InputGroup>
            <InputGroup>
              <Label htmlFor="risk-tolerance">Risk Tolerance</Label>
              <Select defaultValue="moderate">
                <SelectTrigger>
                  <SelectValue placeholder="Select risk level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="aggressive">Aggressive</SelectItem>
                  <SelectItem value="very-aggressive">Very Aggressive</SelectItem>
                </SelectContent>
              </Select>
            </InputGroup>
            <InputGroup>
              <Label htmlFor="time-horizon">Time Horizon</Label>
              <Select defaultValue="5-10">
                <SelectTrigger>
                  <SelectValue placeholder="Select time horizon" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-2">0-2 years (Short Term)</SelectItem>
                  <SelectItem value="3-5">3-5 years (Medium Term)</SelectItem>
                  <SelectItem value="5-10">5-10 years (Long Term)</SelectItem>
                  <SelectItem value="10+">10+ years (Very Long Term)</SelectItem>
                </SelectContent>
              </Select>
            </InputGroup>
          </CardContentStyled>
        </Card>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>AI Strategy Assistant</CardTitle>
            <CardDescription>Describe your strategy in natural language</CardDescription>
          </CardHeader>
          <CardContentStyled>
            <Textarea
              placeholder="I want a diversified portfolio focused on technology and healthcare sectors with moderate risk and a 5-10 year horizon. I prefer companies with strong ESG ratings and stable dividend growth."
              style={{ minHeight: "200px" }}
            />
            <ButtonGroup>
              <Button style={{ width: "100%" }}>Generate Strategy</Button>
            </ButtonGroup>
          </CardContentStyled>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Strategy Composition</CardTitle>
            <CardDescription>AI-generated asset allocation based on your preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <CardGrid>
              <ChartContainer>
                <ChartPlaceholder>
                  <PieChart className="h-8 w-8" style={{ color: "#6b7280" }} />
                  <ChartTitle>Asset Allocation</ChartTitle>
                  <ChartDescription>
                    Your asset allocation chart will appear here after generating a strategy
                  </ChartDescription>
                </ChartPlaceholder>
              </ChartContainer>
              <CardContentStyled>
                <InputGroup>
                  <AllocationItem>
                    <AllocationLabel>
                      <ColorDot style={{ backgroundColor: "#3b82f6" }} />
                      <span className="text-sm font-medium">US Equities</span>
                    </AllocationLabel>
                    <span className="text-sm">45%</span>
                  </AllocationItem>
                  <AllocationItem>
                    <AllocationLabel>
                      <ColorDot style={{ backgroundColor: "#22c55e" }} />
                      <span className="text-sm font-medium">International Equities</span>
                    </AllocationLabel>
                    <span className="text-sm">25%</span>
                  </AllocationItem>
                  <AllocationItem>
                    <AllocationLabel>
                      <ColorDot style={{ backgroundColor: "#eab308" }} />
                      <span className="text-sm font-medium">Fixed Income</span>
                    </AllocationLabel>
                    <span className="text-sm">15%</span>
                  </AllocationItem>
                  <AllocationItem>
                    <AllocationLabel>
                      <ColorDot style={{ backgroundColor: "#a855f7" }} />
                      <span className="text-sm font-medium">Alternative Investments</span>
                    </AllocationLabel>
                    <span className="text-sm">10%</span>
                  </AllocationItem>
                  <AllocationItem>
                    <AllocationLabel>
                      <ColorDot style={{ backgroundColor: "#6b7280" }} />
                      <span className="text-sm font-medium">Cash</span>
                    </AllocationLabel>
                    <span className="text-sm">5%</span>
                  </AllocationItem>
                </InputGroup>
                <InsightsContainer>
                  <InsightsTitle>AI Insights</InsightsTitle>
                  <InsightsText>
                    This balanced allocation provides exposure to growth sectors while maintaining diversification. The
                    technology and healthcare focus aligns with your long-term growth objectives while the fixed income
                    portion helps reduce overall portfolio volatility.
                  </InsightsText>
                </InsightsContainer>
              </CardContentStyled>
            </CardGrid>
          </CardContent>
          <CardFooter>
            <Button variant="outline" style={{ width: "100%" }}>
              Refine Strategy
            </Button>
          </CardFooter>
        </Card>
      </CardGrid>
    </GridContainer>
  );
}