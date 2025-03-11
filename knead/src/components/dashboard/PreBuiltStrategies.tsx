import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, ChevronRight } from "lucide-react";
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

const ControlsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ViewToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: 0.375rem;
  border: 1px solid ${({ theme }) => theme.borderColor};
  padding: 0.5rem 0.75rem;
`;

const StrategyGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const CardContentStyled = styled(CardContent)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  font-size: 0.875rem;
`;

const TabsContentStyled = styled(TabsContent)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CenterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PlaceholderContainer = styled.div`
  display: flex;
  height: 18.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  border: 1px dashed ${({ theme }) => theme.borderColor};
`;

const PlaceholderContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
`;

const PlaceholderTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 500;
`;

const PlaceholderText = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.muted};
`;

export default function PreBuiltStrategies() {
  return (
    <GridContainer>
      <HeaderSection>
        <Title>Pre-Built Strategies</Title>
        <ControlsGroup>
          <Select defaultValue="popular">
            <SelectTrigger style={{ width: "180px" }}>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="performance">Best Performance</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="risk">Lowest Risk</SelectItem>
            </SelectContent>
          </Select>
          <ViewToggle>
            <Button variant="ghost" size="icon" style={{ height: "1.25rem", width: "1.25rem" }}>
              <ChevronDown style={{ height: "1rem", width: "1rem" }} />
              <span className="sr-only">List view</span>
            </Button>
            <Button variant="ghost" size="icon" style={{ height: "1.25rem", width: "1.25rem" }}>
              <ChevronRight style={{ height: "1rem", width: "1rem" }} />
              <span className="sr-only">Grid view</span>
            </Button>
          </ViewToggle>
        </ControlsGroup>
      </HeaderSection>
      <Tabs defaultValue="all">
        <TabsList style={{ marginBottom: "1rem" }}>
          <TabsTrigger value="all">All Strategies</TabsTrigger>
          <TabsTrigger value="long-term">Long Term</TabsTrigger>
          <TabsTrigger value="tech">Technology Focus</TabsTrigger>
          <TabsTrigger value="dividend">Dividend Growth</TabsTrigger>
          <TabsTrigger value="esg">ESG</TabsTrigger>
          <TabsTrigger value="diversified">Diversification</TabsTrigger>
        </TabsList>
        <TabsContentStyled value="all">
          <StrategyGrid>
            {[
              {
                title: "Global Technology Leaders",
                description: "High-growth technology companies with strong market positions",
                performance: "+18.4%",
                risk: "Aggressive",
                category: "Technology Focus",
              },
              {
                title: "Dividend Aristocrats",
                description: "Companies with 25+ years of dividend increases",
                performance: "+9.2%",
                risk: "Conservative",
                category: "Dividend Growth",
              },
              {
                title: "ESG Champions",
                description: "Top-rated companies for environmental and social governance",
                performance: "+12.7%",
                risk: "Moderate",
                category: "ESG",
              },
              {
                title: "All-Weather Portfolio",
                description: "Balanced allocation designed to perform in any market condition",
                performance: "+10.5%",
                risk: "Conservative",
                category: "Diversification",
              },
              {
                title: "Emerging Markets Growth",
                description: "High-potential companies in developing economies",
                performance: "+15.8%",
                risk: "Aggressive",
                category: "Long Term",
              },
              {
                title: "AI & Automation",
                description: "Companies leading in artificial intelligence and automation",
                performance: "+22.1%",
                risk: "Very Aggressive",
                category: "Technology Focus",
              },
            ].map((strategy, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{strategy.title}</CardTitle>
                  <CardDescription>{strategy.description}</CardDescription>
                </CardHeader>
                <CardContentStyled>
                  <div>
                    <p style={{ color: "#6b7280" }}>Annual Return</p>
                    <p style={{ fontWeight: 500, color: "#22c55e" }}>{strategy.performance}</p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Risk Level</p>
                    <p style={{ fontWeight: 500 }}>{strategy.risk}</p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Category</p>
                    <p style={{ fontWeight: 500 }}>{strategy.category}</p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Users</p>
                    <p style={{ fontWeight: 500 }}>2.4k+</p>
                  </div>
                </CardContentStyled>
                <CardFooter style={{ display: "flex", gap: "0.5rem" }}>
                  <Button variant="outline" style={{ width: "100%" }}>
                    Preview
                  </Button>
                  <Button style={{ width: "100%" }}>Use Strategy</Button>
                </CardFooter>
              </Card>
            ))}
          </StrategyGrid>
          <CenterContainer>
            <Button variant="outline">Load More Strategies</Button>
          </CenterContainer>
        </TabsContentStyled>
        <TabsContent value="long-term">
          <PlaceholderContainer>
            <PlaceholderContent>
              <PlaceholderTitle>Long Term Strategies</PlaceholderTitle>
              <PlaceholderText>Long-term investment strategies will appear here</PlaceholderText>
            </PlaceholderContent>
          </PlaceholderContainer>
        </TabsContent>
        <TabsContent value="tech">
          <PlaceholderContainer>
            <PlaceholderContent>
              <PlaceholderTitle>Technology Focus Strategies</PlaceholderTitle>
              <PlaceholderText>Technology-focused investment strategies will appear here</PlaceholderText>
            </PlaceholderContent>
          </PlaceholderContainer>
        </TabsContent>
        <TabsContent value="dividend">
          <PlaceholderContainer>
            <PlaceholderContent>
              <PlaceholderTitle>Dividend Growth Strategies</PlaceholderTitle>
              <PlaceholderText>Dividend growth investment strategies will appear here</PlaceholderText>
            </PlaceholderContent>
          </PlaceholderContainer>
        </TabsContent>
        <TabsContent value="esg">
          <PlaceholderContainer>
            <PlaceholderContent>
              <PlaceholderTitle>ESG Strategies</PlaceholderTitle>
              <PlaceholderText>ESG investment strategies will appear here</PlaceholderText>
            </PlaceholderContent>
          </PlaceholderContainer>
        </TabsContent>
        <TabsContent value="diversified">
          <PlaceholderContainer>
            <PlaceholderContent>
              <PlaceholderTitle>Diversification Strategies</PlaceholderTitle>
              <PlaceholderText>Diversified investment strategies will appear here</PlaceholderText>
            </PlaceholderContent>
          </PlaceholderContainer>
        </TabsContent>
      </Tabs>
    </GridContainer>
  );
}