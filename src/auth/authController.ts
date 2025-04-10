import { Controller, Route, Body, Get, Post, Header, Tags } from "tsoa";
import {
  AuthService,
  CheckOrCreateRequestBody,
  AuthCheckOrCreateMessage,
  StoreTokenRequestBody,
  StoreTokenMessage,
  CreateOldTokenMappingMessage,
  CreateOldTokenMappingRequestBody,
  RemoveTokenRequestBody,
  RemoveTokenMessage,
  GetAlpacaIdMessage,
} from "./authService";

@Route("auth")
@Tags("Authentication")
export class AuthController extends Controller {
  @Post("/check-or-create")
  public async checkOrCreate(
    @Body() checkOrCreateRequestBody: CheckOrCreateRequestBody,
  ): Promise<AuthCheckOrCreateMessage> {
    return new AuthService().checkOrCreate(checkOrCreateRequestBody);
  }

  @Post("/store-token")
  public async storeToken(
    @Body() storeTokenRequestBody: StoreTokenRequestBody,
  ): Promise<StoreTokenMessage> {
    return new AuthService().storeToken(storeTokenRequestBody);
  }

  @Post("/create-old-token-mapping")
  public async createOldTokenMapping(
    @Body() createOldTokenMappingRequestBody: CreateOldTokenMappingRequestBody,
  ): Promise<CreateOldTokenMappingMessage> {
    return new AuthService().createOldTokenMapping(
      createOldTokenMappingRequestBody,
    );
  }

  @Post("/remove-token")
  public async removeToken(
    @Body() removeTokenRequestBody: RemoveTokenRequestBody,
  ): Promise<RemoveTokenMessage> {
    return new AuthService().removeToken(removeTokenRequestBody);
  }

  @Get("/alpaca-id")
  public async getAlpacaId(
    @Header("Authorization") getAlpacaIdRequestAuthHeader: string,
  ): Promise<GetAlpacaIdMessage> {
    return new AuthService().getAlpacaId(getAlpacaIdRequestAuthHeader);
  }
}
