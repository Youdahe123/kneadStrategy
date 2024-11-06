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

        std::string orderResponse(std::string status, unsigned int limit, time_t after, time_t until, std::string direction, bool nested, std::string tickers, std::string side);


    private:


       





};



#endif