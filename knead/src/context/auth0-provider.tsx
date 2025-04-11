import { Auth0Provider } from "@auth0/auth0-react";
import { ReactNode } from "react";
import { auth0Config } from "@/auth0-config";
import { useNavigate } from "@tanstack/react-router";

interface Auth0ProviderProps {
  children: ReactNode;
}

interface AppState {
  returnTo?: string;
  targetUrl?: string;
  [key: string]: string | undefined;
}

export const Auth0ProviderWithNavigate = ({ children }: Auth0ProviderProps) => {
  const navigate = useNavigate();

  const onRedirectCallback = (appState: AppState | undefined) => {
    console.log("Auth0 callback received", { appState });
    const returnTo = appState?.returnTo || "/dashboard";
    console.log("Redirecting to:", returnTo);
    navigate({ to: returnTo });
  };

  return (
    <Auth0Provider
      {...auth0Config}
      onRedirectCallback={onRedirectCallback}
      cacheLocation="localstorage"
    >
      {children}
    </Auth0Provider>
  );
};
