#ifndef ORDERBOOK_H
#define ORDERBOOK_H

#include <vector>
#include <memory>
#include "orderMS.h"
#include "order.h"

class OrderBook {

    public:

        std::vector<std::shared_ptr<Order>> book;
        OrderMatchingStrategy* strategy;


    private:


       





};



#endif