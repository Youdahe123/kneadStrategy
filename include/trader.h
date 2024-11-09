#ifndef TRADER_H
#define TRADER_H


#include <memory>  
#include <vector>  
#include <map>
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

    void buy(const Stock& stock, int amount);
    void sell(const Stock& stock, int amount);  
    void assets();
    void getAllAccounts();
    void getAccountByID(std::string AccountID);
    void closeAccount(std::string AccountID);
    void getAccountTradingDetails(std::string AccountID);






    const std::vector<std::shared_ptr<Order>>& getOrders() const;  
    std::map<std::string, int> getStocks() const;

    int id_counter();

    
    
    
    
    
    





private:


    int id;
    std::string name;
    std::map<std::string, int> stocks;
    std::vector<std::shared_ptr<Order>> orders;
    int getID();
    void addStock(const Stock& stock, int amount);
    
    std::unique_ptr<alpaca::ApiClient> alpacaClient;  
    std::unique_ptr<OrderFactory> orderFactory;
    std::unique_ptr<OrderBook> orderBook;

    
};

#endif
