import { GetTokenSilentlyOptions } from "@auth0/auth0-react";

export interface AuthServiceConfig {
  baseUrl: string;
  tokenTTL: number;
}

export interface TokenInfo {
  token: string;
  timestamp: number;
  alpacaId?: string;
}

export class AuthService {
  private token: TokenInfo | null = null;
  private readonly config: AuthServiceConfig;

  constructor(config: Partial<AuthServiceConfig> = {}) {
    this.config = {
      baseUrl: "http://localhost:3001",
      tokenTTL: 50000, // 50 seconds, slightly less than the 60s Redis TTL
      ...config,
    };
  }

  public isTokenValid(): boolean {
    if (!this.token) return false;
    return Date.now() - this.token.timestamp < this.config.tokenTTL;
  }

  public async getToken(
    getTokenSilently: (options?: GetTokenSilentlyOptions) => Promise<string>
  ): Promise<string> {
    if (this.isTokenValid()) {
      return this.token!.token;
    }

    const newToken = await getTokenSilently();
    this.token = {
      token: newToken,
      timestamp: Date.now(),
    };
    return newToken;
  }

  public async fetchAlpacaId(
    token: string
  ): Promise<{ success: boolean; alpacaId?: string }> {
    try {
      const response = await fetch(`${this.config.baseUrl}/auth/alpaca-id`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        return { success: false };
      }

      const data = await response.json();
      if (data.success && data.alpacaId) {
        this.token = {
          ...this.token!,
          alpacaId: data.alpacaId,
        };
      }
      return data;
    } catch (error) {
      console.error("Error fetching Alpaca ID:", error);
      return { success: false };
    }
  }

  public async remapTokenToAlpaca(
    token: string,
    email: string
  ): Promise<{ success: boolean; alpacaId?: string }> {
    try {
      // Check/create user with email
      const userResponse = await fetch(
        `${this.config.baseUrl}/auth/check-or-create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const userData = await userResponse.json();
      if (!userData.success) {
        return { success: false };
      }

      // Store token mapping
      const storeResponse = await fetch(
        `${this.config.baseUrl}/auth/store-token`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token,
            alpacaId: userData.alpacaId,
          }),
        }
      );

      const storeData = await storeResponse.json();
      if (!storeData.success) {
        return { success: false };
      }

      this.token = {
        ...this.token!,
        alpacaId: userData.alpacaId,
      };

      return { success: true, alpacaId: userData.alpacaId };
    } catch (error) {
      console.error("Error remapping token:", error);
      return { success: false };
    }
  }

  public clearToken(): void {
    this.token = null;
  }

  public getCurrentAlpacaId(): string | undefined {
    return this.token?.alpacaId;
  }
}
