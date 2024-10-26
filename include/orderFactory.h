#ifndef ORDERFACTORY_H
#define ORDERFACTORY_H
#include "order.h"
#include <memory> 


class OrderFactory {


    public:


        std::unique_ptr<Order> createOrder(int a, double b, int c);
        


};




#endif