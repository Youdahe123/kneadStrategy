#ifndef ORDERBOOK_H
#define ORDERBOOK_H

#include <vector>
#include "orderMS.h"

class OrderBook {

    public:

        std::vector<shared_ptr<Order>> book;
        OrderMatchingStrategy* strategy;


    private:


       





};



#endif