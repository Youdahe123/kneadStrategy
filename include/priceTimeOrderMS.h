#ifndef PRICETIMEORDERMS_H
#define PRICETIMEORDERMS_H
#include <vector>
#include <memory>
#include "order.h"
class PriceTimeOrderMatchingStrategy{

    private:



        void matchOrders(std::vector<std::shared_ptr<Order>> &a, std::vector<std::shared_ptr<Order>>& b); // need to redefine parameters



};


#endif