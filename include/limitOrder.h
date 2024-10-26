#ifndef LIMITORDER_H
#define LIMITORDER_H
#include <string>
#include "order.h"


class LimitOrder : public Order{


    private:


        std::string getOrderType();



};



#endif