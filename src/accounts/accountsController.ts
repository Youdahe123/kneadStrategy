import { Route, Controller, Post, Get, Body, Path, Tags } from "tsoa";
import { Account, AccountDetails, CryptoStatusType } from "./accountsModel";
import { Asset } from "../assets/assetsModel";
import {
  AccountsService,
  AccountCreationParams,
  AccountClosingParams,
} from "./accountsService";

@Route("account")
@Tags("Broker Account")
export class AccountsController extends Controller {
  @Post("/createAccount")
  public async createAccount(
    @Body() createAccountRequestBody: AccountCreationParams,
  ): Promise<Account> {
    return new AccountsService().createAccount(createAccountRequestBody);
  }

  @Post("/closeAccount")
  public async closeAccount(
    @Body() closeAccountRequestBody: AccountClosingParams,
  ): Promise<Account> {
    return new AccountsService().closeAccount(closeAccountRequestBody);
  }

  @Get("/details")
  public async getAccountDetails(): Promise<AccountDetails> {
    return new AccountsService().getAccountDetails();
  }

  @Get("/paperAssets")
  public async getPaperAssets(): Promise<Asset[]> {
    return new AccountsService().getPaperAssets();
  }

  @Get("/brokerAssets")
  public async getBrokerAssets(): Promise<Asset[]> {
    return new AccountsService().getBrokerAssets();
  }

  @Get("/{account_id}/kyc")
  public async getAccountKYCStatus(
    @Path() account_id: string
  ): Promise<{ cryptoStatus: CryptoStatusType; kyc_results: Account['kyc_results'] }> {
    return new AccountsService().getAccountKYCStatus(account_id);
  }
}
