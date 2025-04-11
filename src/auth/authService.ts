import { RedisService } from "../util/redisService";
import mysql from "mysql2/promise";
import jwt from "jsonwebtoken";
import { IncomingHttpHeaders } from "http";

export interface CheckOrCreateRequestBody {
  email: string;
}

export interface AuthCheckOrCreateMessage {
  success: boolean;
  message: string;
  alpacaId: string;
}

export interface StoreTokenRequestBody {
  token: string;
  alpacaId: string | null;
}

export type StoreTokenMessage = Partial<AuthCheckOrCreateMessage> & {
  ttl: number;
};

export type CreateOldTokenMappingRequestBody = Partial<StoreTokenRequestBody>;

export type CreateOldTokenMappingMessage = Partial<AuthCheckOrCreateMessage>;

export type RemoveTokenRequestBody = CreateOldTokenMappingRequestBody;
export type RemoveTokenMessage = CreateOldTokenMappingMessage;

export type GetAlpacaIdMessage = RemoveTokenMessage;

export class AuthService {
  private pool = mysql.createPool({
    host: "engine_mariadb",
    user: "trading_user",
    password: "trading_password",
    database: "trading_db",
    waitForConnections: true,
    connectionLimit: 15,
    queueLimit: 0,
  });

  private redisService = RedisService.getInstance();

  async checkOrCreate(
    checkOrCreateRequestBody: CheckOrCreateRequestBody
  ): Promise<AuthCheckOrCreateMessage> {
    const { email } = checkOrCreateRequestBody;

    try {
      const connection = await this.pool.getConnection();

      try {
        // Check if user exists
        const [rows] = (await connection.execute(
          "SELECT username, alpaca_id FROM users WHERE username = ?",
          [email]
        )) as [any[], any];

        if (rows.length > 0) {
          console.log("User login successful:", email);
          return {
            success: true,
            message: "User login successful",
            alpacaId: rows[0].alpaca_id,
          };
        }

        // User doesn't exist, create new user with just email until we can get KYC approval from Alpaca and insert their alpaca_id
        const [result] = (await connection.execute(
          "INSERT INTO users (username) VALUES (?)",
          [email]
        )) as [any, any];

        console.log("New user created:", email);
        return {
          success: true,
          message: "User created successfully",
          alpacaId: null,
        };
      } finally {
        connection.release();
      }
    } catch (error) {
      console.error("Database error:", error);
      return {
        success: false,
        message: "Internal server error",
        alpacaId: null,
      };
    }
  }

  async storeToken(
    storeTokenRequestBody: StoreTokenRequestBody
  ): Promise<StoreTokenMessage> {
    const { token, alpacaId } = storeTokenRequestBody;

    if (!token) {
      return {
        success: false,
        message: "Token is required",
        ttl: 0,
      };
    }

    try {
      // Debug: Log token contents
      const decodedToken = jwt.decode(token);
      console.log(
        "[Debug] Token contents:",
        JSON.stringify(decodedToken, null, 2)
      );

      if (alpacaId) {
        await this.redisService.storeTokenMapping(token, alpacaId);
      }

      return {
        success: true,
        message: "Token mapping stored successfully",
        ttl: this.redisService["TOKEN_TTL"],
      };
    } catch (error) {
      console.error("Error storing token mapping:", error);
      return {
        success: false,
        message: "Failed to store token mapping",
        ttl: 0,
      };
    }
  }

  async createOldTokenMapping(
    createOldTokenMappingRequestBody: CreateOldTokenMappingRequestBody
  ): Promise<CreateOldTokenMappingMessage> {
    const { token } = createOldTokenMappingRequestBody;

    if (!token) {
      return {
        success: false,
        message: "Token is required",
      };
    }

    try {
      const redisService = RedisService.getInstance();
      await redisService.removeTokenMapping(token);
      return {
        success: true,
        message: "Token mapping removed successfully",
      };
    } catch (error) {
      console.error("Error removing token mapping:", error);
      return {
        success: false,
        message: "Failed to remove token mapping",
      };
    }
  }

  async removeToken(
    removeTokenRequestBody: RemoveTokenRequestBody
  ): Promise<RemoveTokenMessage> {
    const { token } = removeTokenRequestBody;

    if (!token) {
      return {
        success: false,
        message: "Token is required",
      };
    }

    try {
      const redisService = RedisService.getInstance();
      await this.redisService.removeTokenMapping(token);

      return {
        success: true,
        message: "Token mapping removed successfully",
      };
    } catch (error) {
      console.error("Error removing token mapping:", error);
      return {
        success: true,
        message: "Failed to remove token mapping",
      };
    }
  }

  async getAlpacaId(
    getAlpacaIdRequestAuthHeader: string
  ): Promise<GetAlpacaIdMessage> {
    const authHeader = getAlpacaIdRequestAuthHeader;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return {
        success: false,
        alpacaId: "not found",
      };
    }

    const token = authHeader.split(" ")[1];

    try {
      console.log("\n[DEBUG] Starting alpaca_id resolution for token...");

      // First try to get alpaca_id from current token
      let alpacaId = await this.redisService.getAlpacaIdFromToken(token);
      console.log("[DEBUG] Direct token mapping result:", {
        found: !!alpacaId,
        alpacaId: alpacaId || "not found",
      });

      if (!alpacaId) {
        // Decode token to get email
        const decodedToken = jwt.decode(token) as any;
        const email = decodedToken?.email;

        if (!email) {
          console.log("[DEBUG] No email found in token");
          return {
            success: false,
            alpacaId: "not found",
          };
        }

        console.log(
          "[DEBUG] Attempting permanent user mapping lookup for email:",
          email
        );

        // Try to get alpaca_id from permanent user mapping first
        alpacaId = await this.redisService.getAlpacaIdFromEmail(email);
        console.log("[DEBUG] Permanent user mapping result:", {
          found: !!alpacaId,
          alpacaId: alpacaId || "not found",
        });

        // If not in permanent mapping, fall back to database
        if (!alpacaId) {
          console.log("[DEBUG] Falling back to database lookup");
          const connection = await this.pool.getConnection();

          try {
            // Look up user by email
            const [users] = (await connection.execute(
              "SELECT username, alpaca_id FROM users WHERE username = ?",
              [email]
            )) as [any[], any];

            if (users.length > 0 && users[0].alpaca_id) {
              alpacaId = users[0].alpaca_id;
              console.log("[DEBUG] Database lookup result:", {
                found: true,
                alpacaId: alpacaId,
              });

              // Store both token mapping and permanent user mapping
              if (alpacaId) {
                await this.redisService.storeTokenMapping(
                  token,
                  alpacaId,
                  email
                );
                console.log("[DEBUG] Stored new mappings in Redis");
              }
            } else {
              console.log("[DEBUG] User not found in database or no alpaca_id");
            }
          } finally {
            connection.release();
          }
        } else {
          // If found in permanent mapping, just store the token mapping
          if (alpacaId) {
            await this.redisService.storeTokenMapping(token, alpacaId);
            console.log(
              "[DEBUG] Stored token mapping from permanent user mapping"
            );
          }
        }
      }

      if (!alpacaId) {
        console.log("[DEBUG] No alpaca_id found through any method");
        return {
          success: false,
          alpacaId: "not found",
        };
      }

      console.log("[DEBUG] Final resolution successful:", {
        alpacaId,
        source: alpacaId ? "Found" : "Not Found",
      });

      return {
        success: true,
        alpacaId,
      };
    } catch (error) {
      console.error("[DEBUG] Error in alpaca_id resolution:", error);
      return {
        success: false,
        alpacaId: "not found",
      };
    }
  }
}
