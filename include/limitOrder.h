#ifndef LIMITORDER_H
#define LIMITORDER_H
#include <string>
#include "order.h"


// defines the behavior of different order types
// Basically how orders are added to order book 
// How they interact with one sanother like buy and sell


class LimitOrder : public Order{


    private:


        std::string getOrderType();



};



#endif