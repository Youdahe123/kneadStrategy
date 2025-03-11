import styled from "styled-components";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Container = styled.div`
  display: grid;
  gap: 1.5rem;
  background-color: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.text};
  padding: 1.5rem;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  letter-spacing: -0.025em;
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SearchInput = styled(Input)`
  width: 250px;
`;

const StyledTabsList = styled(TabsList)`
  margin-bottom: 1rem;
`;

const StrategyGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CenteredContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  border: 1px dashed ${({ theme }) => theme.borderColor};
  border-radius: 0.375rem;
  text-align: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.muted};
`;

const CardHeaderContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Avatar = styled.img`
  border-radius: 50%;
`;

const DescriptionText = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.muted};
`;

const CardContentFooter = styled.div`
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const PerformanceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PerformanceText = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.greenText};
`;

const YTDText = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.muted};
`;

const ReactionContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ReactionItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const CenteredButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export default function CommunitySection() {
  return (
    <Container>
      <Header>
        <Title>Community</Title>
        <SearchContainer>
          <SearchInput placeholder="Search strategies..." />
          <Button>Share Your Strategy</Button>
        </SearchContainer>
      </Header>
      <Tabs defaultValue="trending">
        <StyledTabsList>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
        </StyledTabsList>
        <TabsContent value="trending">
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <StrategyGrid>
              {strategies.map((strategy, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardHeaderContent>
                      <Avatar
                        src={strategy.avatar || "/placeholder.svg"}
                        alt={strategy.author}
                        width={40}
                        height={40}
                      />
                      <div>
                        <CardTitle style={{ fontSize: "1rem" }}>{strategy.title}</CardTitle>
                        <CardDescription>by {strategy.author}</CardDescription>
                      </div>
                    </CardHeaderContent>
                  </CardHeader>
                  <CardContent>
                    <DescriptionText>{strategy.description}</DescriptionText>
                    <CardContentFooter>
                      <PerformanceContainer>
                        <PerformanceText>{strategy.performance}</PerformanceText>
                        <YTDText>YTD Return</YTDText>
                      </PerformanceContainer>
                      <ReactionContainer>
                        <ReactionItem>
                          <span>{strategy.likes}</span>
                          <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>Likes</span>
                        </ReactionItem>
                        <ReactionItem>
                          <span>{strategy.comments}</span>
                          <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>Comments</span>
                        </ReactionItem>
                      </ReactionContainer>
                    </CardContentFooter>
                  </CardContent>
                  <CardFooter style={{ display: "flex", gap: "0.5rem" }}>
                    <Button variant="outline" style={{ flex: 1 }}>
                      View Details
                    </Button>
                    <Button style={{ flex: 1 }}>Clone Strategy</Button>
                  </CardFooter>
                </Card>
              ))}
            </StrategyGrid>
            <CenteredButtonContainer>
              <Button variant="outline">Load More</Button>
            </CenteredButtonContainer>
          </div>
        </TabsContent>
        <TabsContent value="recent">
          <CenteredContainer>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>Recent Strategies</h3>
            <p>Recently shared strategies will appear here</p>
          </CenteredContainer>
        </TabsContent>
        <TabsContent value="following">
          <CenteredContainer>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>Following</h3>
            <p>Strategies from users you follow will appear here</p>
          </CenteredContainer>
        </TabsContent>
        <TabsContent value="discussions">
          <CenteredContainer>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>Discussions</h3>
            <p>Community discussions will appear here</p>
          </CenteredContainer>
        </TabsContent>
      </Tabs>
    </Container>
  );
}

const strategies = [
  {
    title: "Tech Momentum Strategy",
    author: "Sarah Johnson",
    avatar: "/placeholder-user.jpg",
    description:
      "A momentum-based approach focusing on high-growth tech stocks with strong earnings",
    performance: "+24.7%",
    likes: 342,
    comments: 56,
  },
  {
    title: "Balanced Income Portfolio",
    author: "Michael Chen",
    avatar: "/placeholder-user.jpg",
    description:
      "Dividend-focused strategy with a mix of blue-chip stocks and REITs for stable income",
    performance: "+11.3%",
    likes: 287,
    comments: 42,
  },
  {
    title: "Green Energy Revolution",
    author: "Emma Williams",
    avatar: "/placeholder-user.jpg",
    description: "Focused on renewable energy companies and sustainable technologies",
    performance: "+19.8%",
    likes: 256,
    comments: 38,
  },
  {
    title: "Small Cap Value Hunters",
    author: "David Rodriguez",
    avatar: "/placeholder-user.jpg",
    description: "Identifying undervalued small-cap companies with strong fundamentals",
    performance: "+16.5%",
    likes: 198,
    comments: 27,
  },
];