#ifndef TRADER_H
#define TRADER_H

#include "stock.h"
#include "orderFactory.h"
#include "orderBook.h"


class trader{


    public:

        int id_counter();
        int id;
        std::string name;
        std::vector<stock> stocks;
        OrderFactory* orderFactory;
        OrderBook* orderBook;
        vector<shared_ptr<Order>> orders;






    private:


        void buy(Stock, int amount);
        void sell(Stock, int amount);
        void trade(double x, double y, int a, int b); // need to redefine parameters 
        int getID();
        const vector<shared_ptr<Order>>& getOrders();
        void addStock(Stock);
        vector<Stock> getStocks();

        








};






#endif 