#include "marketData.h"



marketStock::marketStock(const std::string& api_key, const std::string& api_secret_key){

    alpacaClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "data.alpaca.markets", false);
    
    // authenticate before using api:

    
    alpacaClient->authenticate("/v2/stocks");
    
}

void marketStock::historicalAuctions(const std::vector<std::string>& symbols, const std::string& start, const std::string& end, const std::string& limit, const std::string& orientation){

    // two symbols: AAPL%2C%20GOOG& 
    // one symbol: AAPL
    // three: AAPL%2C%20GOOG%2C%20TSLA& 

    std::string final_symbol_name = "symbols=";
    final_symbol_name += symbols.at(0);
    if (symbols.size() > 1){
        for (int i = 1; i < symbols.size(); ++i){
            std::string new_symbol = "%2C" + symbols.at(i);
            final_symbol_name += new_symbol;
            
        }
    }
    final_symbol_name += "&";


    std::string target = "/v2/stocks/auctions?" + final_symbol_name + "start=" + start + "&end=" + end + "&limit=" + limit + "&feed=sip&sort=" + orientation; 

    auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok) {
        std::cout << "Market Data grab good" << ": " << response.body() << std::endl;
    } else {
        std::cerr << "Failed to grab market data: " << response.body() << std::endl;
    }
}


