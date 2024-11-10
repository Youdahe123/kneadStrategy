#include "../include/assets.h"

void retrieveAllAssets(const std::string& api_key, const std::string& api_secret_key, const std::vector<std::string>& attributes, const std::string& status, const std::string& asset_class){
    std::unique_ptr<alpaca::ApiClient> assetsClient;
    assetsClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);
    
    // assets attributes include : 
    // ptp_no_exception, ipo, ptp_with_exception, has_options, options_late_close
    

    std::string target = "/v1/assets?status=" + status + "&asset_class=" + asset_class + "&attributes=";
    for (const auto &attribute : attributes){
        target += attribute;
        target += ",";
    }
    target.pop_back();
    assetsClient->authenticate(target);

    
    
}

void retrieveAssetsIdSymbol(const std::string& api_key, const std::string& api_secret_key, const std::string& assetIdSymbol){
    std::unique_ptr<alpaca::ApiClient> assetsClient;
    assetsClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);

    
    std::string target = "/v1/assets/" + assetIdSymbol;
    assetsClient->authenticate(target);
    
    }




void retrieveEntryRequirementsAssets(const std::string& api_key, const std::string& api_secret_key, const std::vector<std::string>& assets){
    std::unique_ptr<alpaca::ApiClient> assetsClient;
    assetsClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);

    std::string target = "/v1/assets/entry-requirements?symbols=";

    std::string final_symbol_name = "";
    final_symbol_name += assets.at(0);
    if (assets.size() > 1){
        for (int i = 1; i < assets.size(); ++i){
            std::string new_symbol = "%2C" + assets.at(i);
            final_symbol_name += new_symbol;
            
        }
    }
    target += final_symbol_name;
    assetsClient->authenticate(target);

}
 


 