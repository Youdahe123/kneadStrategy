export const auth0Config = {
  domain: import.meta.env.VITE_AUTH0_DOMAIN || "",
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID || "",
  authorizationParams: {
    redirect_uri:
      import.meta.env.VITE_AUTH0_CALLBACK_URL ||
      "http://localhost:5173/dashboard",
    audience: `${import.meta.env.VITE_AUTH0_AUDIENCE}`,
    scope: "openid profile email read:account write:account",
    returnTo: "http://localhost:5173",
  },
};
