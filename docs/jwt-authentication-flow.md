# JWT Authentication and Token Mapping Flow

## Overview
This document details the JWT authentication flow and token mapping process in the Knead Trading Engine. The system uses a combination of Auth0 for authentication, Redis for token mapping, and MariaDB for user data persistence.

## Components
- **Auth0**: Handles user authentication and issues JWTs
- **Redis**: Manages token-to-alpacaId mappings and user caching
- **MariaDB**: Stores permanent user data and alpaca_id associations

## Token Configuration
- **Audience**: `https://knead-backend/`
- **TTL**: 60 seconds (Redis mapping expiration)
- **Required Claims**: email, exp, iat, sub

## Authentication Flow

### 1. Initial Login
```mermaid
sequenceDiagram
    User->>Frontend: Clicks Login
    Frontend->>Auth0: Redirect to Auth0
    Auth0->>Frontend: Returns with JWT
    Frontend->>Backend: POST /auth/check-or-create
    Backend->>Database: Check/Create User
    Backend->>Frontend: Return alpacaId
    Frontend->>Backend: POST /auth/store-token
    Backend->>Redis: Store token mapping
```

### 2. Token Mapping Resolution (GET /auth/alpaca-id)

#### Path 1: Direct Token Mapping
1. Check Redis for direct token mapping
2. If found and not expired, return alpaca_id
3. If not found or expired, proceed to Path 2

#### Path 2: Permanent User Mapping
1. Extract email from JWT
2. Check Redis for permanent user mapping
3. If found:
   - Store new token mapping
   - Return alpaca_id
4. If not found, proceed to Path 3

#### Path 3: Database Fallback
1. Query database using email
2. If user found with alpaca_id:
   - Store token mapping in Redis
   - Store permanent user mapping in Redis
   - Return alpaca_id
3. If not found, return 404 (Account setup required)

## API Endpoints

### POST /auth/check-or-create
- **Purpose**: Creates or retrieves user account
- **Input**: `{ email: string }`
- **Output**: `{ success: boolean, alpacaId: string | null }`
- **Usage**: Called after initial Auth0 authentication

### POST /auth/store-token
- **Purpose**: Maps JWT to alpaca_id in Redis
- **Input**: `{ token: string, alpacaId: string }`
- **Output**: `{ success: boolean, ttl: number }`
- **Usage**: Called after successful user verification

### GET /auth/alpaca-id
- **Purpose**: Resolves alpaca_id from JWT
- **Input**: Bearer token in Authorization header
- **Output**: `{ success: boolean, alpacaId: string }`
- **Usage**: Called for API authentication

## Redis Key Structure
- Token mappings: `auth:map:<hashed_token>`
- User mappings: `user:map:<email>`

## Error Handling

### Token Expiration
1. Redis mappings expire after 60 seconds
2. Expired mappings trigger re-verification flow
3. System automatically cleans up expired mappings

### Failed Authentication
- Invalid token: 401 Unauthorized
- Missing mapping: 404 Not Found
- Server errors: 500 Internal Error

## Security Considerations
1. Tokens are hashed before storage
2. No sensitive data in Redis
3. Automatic cleanup of expired mappings
4. Database fallback for reliability

## Debugging

### Debug Logs Format
```typescript
[DEBUG] Starting alpaca_id resolution for token...
[DEBUG] Direct token mapping result: { found: boolean, alpacaId: string }
[DEBUG] Permanent user mapping result: { found: boolean, alpacaId: string }
[DEBUG] Database lookup result: { found: boolean, alpacaId: string }
```

### Common Issues
1. Token expiration mismatch between Auth0 and Redis
2. Missing email claim in JWT
3. Database connection issues during fallback
4. Redis connection failures

## Implementation Example

### Token Resolution Process
```typescript
// 1. Try direct token mapping
let alpacaId = await redisService.getAlpacaIdFromToken(token);

if (!alpacaId) {
  // 2. Try permanent user mapping
  const email = extractEmailFromToken(token);
  alpacaId = await redisService.getAlpacaIdFromEmail(email);
  
  if (!alpacaId) {
    // 3. Fallback to database
    alpacaId = await getDatabaseAlpacaId(email);
    if (alpacaId) {
      await storeNewMappings(token, email, alpacaId);
    }
  }
}
```

## Best Practices
1. Always verify token expiration
2. Use permanent user mappings for efficiency
3. Implement proper error handling
4. Maintain detailed logging
5. Regular cleanup of expired mappings 