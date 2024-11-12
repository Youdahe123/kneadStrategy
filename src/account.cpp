#include "../include/account.h"

void getAllAccounts(std::string api_key, std::string api_secret){

    std::unique_ptr<alpaca::ApiClient> accountClient;
    accountClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret, "broker-api.sandbox.alpaca.markets", true);
    std::string target = "/v1/accounts";
    accountClient->authenticate(target);


}

bool createAnAccount(std::string api_key, std::string api_secret, std::string account_type){


    std::unique_ptr<alpaca::ApiClient> accountClient;
    accountClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret, "broker-api.sandbox.alpaca.markets", true);
    std::string target = "/v1/accounts";
    std::string body;


    accountClient->authenticate(target, body, true);





}
