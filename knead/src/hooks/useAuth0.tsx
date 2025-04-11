import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const useAuth = () => {
  const {
    isAuthenticated,
    isLoading,
    user,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
    error,
  } = useAuth0();
  const navigate = useNavigate();

  // Log initial mount and Auth0 state
  useEffect(() => {
    console.log("[Auth Hook] Initial mount with state:", {
      isAuthenticated,
      isLoading,
      hasUser: !!user,
      userEmail: user?.email,
      hasError: !!error,
    });
  }, []);

  useEffect(() => {
    console.log("[Auth Hook] Auth state changed:", {
      isAuthenticated,
      isLoading,
      hasUser: !!user,
      userEmail: user?.email,
      hasError: !!error,
    });
    if (!isLoading && !isAuthenticated) {
      console.log("[Auth Hook] Redirecting to login page");
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, isLoading, navigate, user, error]);

  const signIn = async () => {
    try {
      console.log("[Auth Hook] Initiating sign in...");
      await loginWithRedirect();
    } catch (err) {
      console.error("[Auth Hook] Error logging in:", err);
      throw err;
    }
  };

  const logOut = async () => {
    try {
      console.log("[Auth Hook] Initiating logout...");
      await logout({ logoutParams: { returnTo: window.location.origin } });
      navigate({ to: "/login" });
    } catch (err) {
      console.error("[Auth Hook] Error logging out:", err);
      throw err;
    }
  };

  const getToken = async () => {
    try {
      console.log("[Auth Hook] Getting access token...");
      return await getAccessTokenSilently();
    } catch (err) {
      console.error("[Auth Hook] Error getting token:", err);
      throw err;
    }
  };

  // Check or create user in database when authenticated
  useEffect(() => {
    const handleUserAuth = async () => {
      console.log("[Auth Hook] handleUserAuth triggered:", {
        isAuthenticated,
        isLoading,
        hasUser: !!user,
        userEmail: user?.email,
        hasError: !!error,
      });

      if (!isAuthenticated || !user?.email) {
        console.log("[Auth Hook] Not authenticated or no user email");
        return;
      }

      try {
        console.log("[Auth Hook] Getting access token...");
        const token = await getAccessTokenSilently();
        console.log("[Auth Hook] Got access token");

        const response = await fetch(
          "http://localhost:3001/auth/check-or-create",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ email: user.email }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.error("[Auth Hook] Server error:", {
            status: response.status,
            statusText: response.statusText,
            error: errorText,
          });
          throw new Error(
            `Server error: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();
        console.log("[Auth Hook] Check/create response:", data);

        if (!data.success) {
          console.error(
            "[Auth Hook] Failed to check/create user:",
            data.message
          );
          throw new Error(data.message || "Failed to check/create user");
        }

        // Store token mapping in Redis
        const storeResponse = await fetch(
          "http://localhost:3001/auth/store-token",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              token,
              alpacaId: data.alpacaId,
            }),
          }
        );

        if (!storeResponse.ok) {
          const errorText = await storeResponse.text();
          console.error("[Auth Hook] Store token error:", {
            status: storeResponse.status,
            statusText: storeResponse.statusText,
            error: errorText,
          });
          throw new Error(
            `Failed to store token: ${storeResponse.status} ${storeResponse.statusText}`
          );
        }

        const storeData = await storeResponse.json();
        console.log("[Auth Hook] Store token response:", storeData);

        if (!storeData.success) {
          console.error(
            "[Auth Hook] Failed to store token mapping:",
            storeData.message
          );
          throw new Error(storeData.message || "Failed to store token mapping");
        }

        console.log("[Auth Hook] Authentication flow completed successfully");
      } catch (error) {
        console.error("[Auth Hook] Error in handleUserAuth:", error);
        throw error;
      }
    };

    handleUserAuth();
  }, [isAuthenticated, user, getAccessTokenSilently, error]);

  return {
    currentUser: user,
    loading: isLoading,
    error,
    signIn,
    logOut,
    getToken,
    isAuthenticated,
  };
};
