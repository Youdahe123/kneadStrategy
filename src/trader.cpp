#include "trader.h"
#include "apiClient.h"


Trader::Trader(const std::string& api_key, const std::string& api_secret_key){
    alpacaClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key);
    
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




int Trader::getID(){


    return this->id;
}

const std::vector<std::shared_ptr<Order>>& Trader::getOrders() const{


   return orders;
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