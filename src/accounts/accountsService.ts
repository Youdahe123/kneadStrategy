import {
  Contact,
  Identity,
  Agreement,
  Account,
  AccountDetails,
  CryptoStatusType,
} from "./accountsModel";
import { Asset } from "../assets/assetsModel";
import axios, { AxiosResponse } from "axios";
import { AlpacaBrokerClient } from "../alpacaBrokerClient";

export interface AccountCreationParams {
  contact: Contact;
  identity: Identity;
  agreements: Agreement[];
}

export interface AccountClosingParams {
  account_id: string;
}

export class AccountsService {
  private alpacaClient = AlpacaBrokerClient.getInstance();

  public async createAccount(
    createAccountRequestBody: AccountCreationParams,
  ): Promise<Account> {
    const { keyId, secretKey } = this.alpacaClient.getCredentials();

    const response: AxiosResponse<Account> = await axios.post(
      "https://broker-api.sandbox.alpaca.markets/v1/accounts",
      createAccountRequestBody,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );

    console.log("Account created: ", response.data);
    return response.data;
  }

  public async closeAccount(
    closeAccountRequestBody: AccountClosingParams,
  ): Promise<Account> {
    const { account_id } = closeAccountRequestBody;
    const CLOSE_ACCOUNT: string = `https://broker-api.sandbox.alpaca.markets/v1/accounts/${account_id}/actions/close`;

    const { keyId, secretKey } = this.alpacaClient.getCredentials();

    const response: AxiosResponse<Account> = await axios.post(
      CLOSE_ACCOUNT,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );

    console.log("Account closed: ", response.data);
    return response.data;
  }

  public async getAccountDetails(): Promise<AccountDetails> {
    const { keyId, secretKey } = this.alpacaClient.getCredentials();
    const response: AxiosResponse<AccountDetails> = await axios.get(
      "https://paper-api.alpaca.markets/v2/account",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );
    console.log("Account Details:", response.data);
    return response.data;
  }

  public async getPaperAssets(): Promise<Asset[]> {
    const { keyId, secretKey } = this.alpacaClient.getCredentials();
    const response: AxiosResponse<Asset[]> = await axios.get(
      "https://paper-api.alpaca.markets/v2/assets",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );
    console.log("Account Assets:", response.data);
    return response.data;
  }

  public async getBrokerAssets(): Promise<Asset[]> {
    const { keyId, secretKey } = this.alpacaClient.getCredentials();
    const response: AxiosResponse<Asset[]> = await axios.get(
      "https://broker-api.alpaca.markets/v2/assets",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
        },
      },
    );

    console.log("Broker accounts assets:", response.data);
    return response.data;
  }

  public async getAccountKYCStatus(
    account_id: string
  ): Promise<{ cryptoStatus: CryptoStatusType; kyc_results: Account['kyc_results'] }> {
    try {
      const { keyId, secretKey } = this.alpacaClient.getCredentials();
      
      const response: AxiosResponse<Account> = await axios.get(
        `https://broker-api.sandbox.alpaca.markets/v1/accounts/${account_id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Basic ${Buffer.from(`${keyId}:${secretKey}`).toString("base64")}`,
          },
        },
      );

      // Extract only the required fields
      const kycStatus = {
        cryptoStatus: response.data.cryptoStatus,
        kyc_results: response.data.kyc_results
      };

      console.log("Account KYC Status:", kycStatus);
      return kycStatus;
    } catch (error: any) {
      console.error(
        "Alpaca API Error:",
        error.response?.data || error.message
      );
      throw error;
    }
  }
}
