#include "../include/clock.h"


void getMarketClockInfo(std::string api_key, std::string api_secret_key){

    std::unique_ptr<alpaca::ApiClient> clockClient;
    clockClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);
    std::string target = "/v1/clock";
    clockClient->authenticate(target);


}