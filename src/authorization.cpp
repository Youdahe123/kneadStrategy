#include "../include/authorization.h"

Authorize(const std::string& api_key, const std::string& api_secret_key){
    alpacaClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key);

    alpacaClient->authenticate();
    
    id = 0; 
}