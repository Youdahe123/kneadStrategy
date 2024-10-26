#ifndef ORDERBOOK_H
#define ORDERBOOK_H

#include <vector>
#include <memory>
#include "orderMS.h"
#include "order.h"


// Manages the list of orders and the order matching part of the engine
// matches buy and sell orders


class OrderBook {

    public:

        std::vector<std::shared_ptr<Order>> book;
        OrderMatchingStrategy* strategy;


    private:


       





};



#endif