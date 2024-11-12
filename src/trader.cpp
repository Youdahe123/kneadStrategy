#include "trader.h"
#include "apiClient.h"


Trader::Trader(const std::string& api_key, const std::string& api_secret_key){
    alpacaClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);
    
    // authenticate before using api:

    
    alpacaClient->authenticate();
    id = 0; 
}


int Trader::id_counter(){
    return ++id; // unique IDs for everyone

}

void Trader::buy(const Stock& stock, int amount) {
    std::string target = "/v2/orders";
    std::string body = "{\"symbol\":\"" + stock.getName() + "\", \"qty\":" + std::to_string(amount) + 
                   ", \"side\":\"buy\", \"type\":\"market\", \"time_in_force\":\"day\"}";


    auto response = alpacaClient->sendPostRequest(target, body);
    if (response.result() == boost::beast::http::status::ok) {
        addStock(stock, amount);
        std::cout << "Buy order placed successfully for " << stock.getName() << ": " << response.body() << std::endl;
    } else {
        std::cerr << "Failed to place buy order: " << response.body() << std::endl;
    }
}

void Trader::sell(const Stock& stock, int amount){

    std::string target = "/v2/orders"; 
    std::string body = "{\"symbol\":\"" + stock.getName() + "\", \"qty\":" + std::to_string(amount) + 
                       ", \"side\":\"sell\", \"type\":\"market\", \"time_in_force\":\"day\"}";

    
    auto response = alpacaClient->sendPostRequest(target, body);
    if (response.result() == boost::beast::http::status::ok) {
        std::cout << "Sell order placed successfully for " << stock.getName() << std::endl;
    } else {
        std::cerr << "Failed to place sell order: " << response.body() << std::endl;
    }

}

void Trader::getAllAccounts(){

    std::string target = "/v1/accounts";
    auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "First 1000 accounts(limit when no query): " << std::endl;

    } else {
        std::cerr << "Couldn't grab accounts or buffer size too small for displaying total json response body" << std::endl;
    }
}

void Trader::getAccountByID(std::string AccountID){

    std::string target = "/v1/accounts/" + AccountID;
    auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "Account with ID " + AccountID + " has been found!" << std::endl;

    } else {
        std::cerr << "Could not find account" << std::endl;
    }

}

void Trader::closeAccount(std::string AccountID){
    std::string target = "/v1/accounts/" + AccountID + "/actions/close";
    std::string body = "";
    auto response = alpacaClient->sendPostRequest(target, body);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "Account with ID " + AccountID + " has been closed!" << std::endl;

    } else {
        std::cerr << "Could not find account" << std::endl;
    }
}

void Trader::getAccountTradingDetails(std::string AccountID){
        std::string target = "/v1/accounts/" + AccountID + "/account";
        auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "Account with ID " + AccountID + " details displayed!" << std::endl;

    } else {
        std::cerr << "Could not find account" << std::endl;
    }

}

void Trader::listOpenPositionsAccount(std::string AccountID){
        std::string target = "/v1/trading/accounts/" + AccountID + "/positions";
        auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "Account with ID " + AccountID + " open positions displayed!" << std::endl;

    } else {
        std::cerr << "Could not find account" << std::endl;
    }

}

void Trader::assets(){
    std::string target = "/v1/assets";
    auto response = alpacaClient->sendGetRequest(target);
    if (response.result() == boost::beast::http::status::ok){
        std:: cout << "Assets grabbed: " << std::endl;

    } else {
        std::cerr << "Couldn't grab assets" << std::endl;
    }
}




int Trader::getID(){


    return this->id;
}



void Trader::addStock(const Stock& stock, int amount){

    stocks[stock.getName()] += amount;


}



std::map<std::string, int> Trader::getStocks() const{

    for (const auto& ticker : stocks){
        std::cout << ticker.first << ": " << ticker.second << std::endl;
    }

    return stocks;
    

    
}