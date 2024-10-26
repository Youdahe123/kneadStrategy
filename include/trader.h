#ifndef TRADER_H
#define TRADER_H


#include <memory>  
#include <vector>  
#include "stock.h"
#include "orderFactory.h"
#include "orderBook.h"
#include "order.h"




// Handles operations pertaining to actually placing the orders through the API or Websocket
// The thing which maintains our portfolio as a whole 



class Trader {  




public:



    int id_counter();
    int id;

    std::string name;
    std::vector<Stock> stocks;  
    OrderFactory* orderFactory;
    OrderBook* orderBook;
    std::vector<std::shared_ptr<Order>> orders;  





private:





    void buy(Stock, int amount);
    void sell(Stock, int amount);
    void trade(double x, double y, int a, int b); 
    int getID();
    const std::vector<std::shared_ptr<Order>>& getOrders();  
    void addStock(Stock);
    std::vector<Stock> getStocks();  


    
};

#endif
