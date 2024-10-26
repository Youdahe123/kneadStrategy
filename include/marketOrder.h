#ifndef MARKETORDER_H
#define MARKETORDER_H
#include <string>
#include "order.h"


class MarketOrder : public Order{


    private:


        std::string getOrderType();




};



#endif