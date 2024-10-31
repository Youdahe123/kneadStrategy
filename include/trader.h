#ifndef TRADER_H
#define TRADER_H


#include <memory>  
#include <vector>  
#include "stock.h"
#include "orderFactory.h"
#include "orderBook.h"
#include "order.h"
#include "apiClient.h"




// Handles operations pertaining to actually placing the orders through the API or Websocket
// The thing which maintains our portfolio as a whole 



class Trader {  




public:

    // Constructor:
    Trader(const std::string& api_key, const std::string& api_secret_key);

    int id_counter();
    int id;

    std::string name;
    std::vector<Stock> stocks;  
    OrderFactory* orderFactory;
    OrderBook* orderBook;
    std::vector<std::shared_ptr<Order>> orders;
    void buy(Stock, int amount);
    void sell(Stock, int amount);  
    const std::vector<std::shared_ptr<Order>>& getOrders();  






private:


     
    int getID();
    void addStock(Stock);
    std::vector<Stock> getStocks();
    std::unique_ptr<alpaca::ApiClient> alpacaClient;  


    
};

#endif
