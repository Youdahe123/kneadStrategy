import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import styled from "styled-components";

const SettingsContainer = styled.div`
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

const PageTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.025em;
`;

const TabsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const StyledTabsList = styled(TabsList)`
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: flex-start;

  @media (min-width: 768px) {
    width: 200px;
  }
`;

const StyledTabsTrigger = styled(TabsTrigger)`
  width: 100%;
  justify-content: flex-start;
`;

const ContentWrapper = styled.div`
  flex: 1;
`;

const ProfileCardContent = styled(CardContent)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AvatarImage = styled.img`
  border-radius: 50%;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const InputGrid = styled.div`
  display: grid;
  gap: 1rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
`;

const PlaceholderContainer = styled.div`
  display: flex;
  height: 300px;
  align-items: center;
  justify-content: center;
  border: 1px dashed ${({ theme }) => theme.borderColor};
  border-radius: 0.375rem;
`;

const PlaceholderInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
`;

export default function AccountSettings() {
  return (
    <SettingsContainer>
      <HeaderRow>
        <PageTitle>Account Settings</PageTitle>
        <Button>Save Changes</Button>
      </HeaderRow>
      <Tabs defaultValue="profile">
        <TabsWrapper>
          <StyledTabsList>
            <StyledTabsTrigger value="profile">Profile</StyledTabsTrigger>
            <StyledTabsTrigger value="portfolios">Portfolios</StyledTabsTrigger>
            <StyledTabsTrigger value="notifications">Notifications</StyledTabsTrigger>
            <StyledTabsTrigger value="security">Security</StyledTabsTrigger>
            <StyledTabsTrigger value="billing">Billing</StyledTabsTrigger>
          </StyledTabsList>
          <ContentWrapper>
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your account profile information
                  </CardDescription>
                </CardHeader>
                <ProfileCardContent>
                  <ProfileHeader>
                    <AvatarImage
                      src="/placeholder-user.jpg"
                      alt="User avatar"
                      width={80}
                      height={80}
                    />
                    <ButtonGroup>
                      <Button variant="outline" size="sm">
                        Change Avatar
                      </Button>
                      <Button variant="ghost" size="sm">
                        Remove
                      </Button>
                    </ButtonGroup>
                  </ProfileHeader>
                  <InputGrid>
                    <InputGroup>
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" defaultValue="John" />
                    </InputGroup>
                    <InputGroup>
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" defaultValue="Doe" />
                    </InputGroup>
                    <InputGroup>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" defaultValue="john.doe@example.com" />
                    </InputGroup>
                    <InputGroup>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" defaultValue="+1 (555) 123-4567" />
                    </InputGroup>
                  </InputGrid>
                  <InputGroup>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      defaultValue="Experienced investor focused on technology and growth stocks. I enjoy sharing strategies and learning from the community."
                    />
                  </InputGroup>
                </ProfileCardContent>
              </Card>
            </TabsContent>
            <TabsContent value="portfolios">
              <Card>
                <CardHeader>
                  <CardTitle>Your Portfolios</CardTitle>
                  <CardDescription>
                    Manage your investment portfolios
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PlaceholderContainer>
                    <PlaceholderInner>
                      <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                        Portfolio Management
                      </h3>
                      <p>Your portfolio management interface will appear here</p>
                    </PlaceholderInner>
                  </PlaceholderContainer>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription>
                    Configure how you receive notifications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PlaceholderContainer>
                    <PlaceholderInner>
                      <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                        Notification Preferences
                      </h3>
                      <p>Your notification settings will appear here</p>
                    </PlaceholderInner>
                  </PlaceholderContainer>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>
                    Manage your account security
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PlaceholderContainer>
                    <PlaceholderInner>
                      <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                        Security Options
                      </h3>
                      <p>Your security settings will appear here</p>
                    </PlaceholderInner>
                  </PlaceholderContainer>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="billing">
              <Card>
                <CardHeader>
                  <CardTitle>Billing Information</CardTitle>
                  <CardDescription>
                    Manage your subscription and payment methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PlaceholderContainer>
                    <PlaceholderInner>
                      <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                        Billing Details
                      </h3>
                      <p>Your billing information will appear here</p>
                    </PlaceholderInner>
                  </PlaceholderContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </ContentWrapper>
        </TabsWrapper>
      </Tabs>
    </SettingsContainer>
  );
}