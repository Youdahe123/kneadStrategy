#ifndef ORDERMS_H
#define ORDERMS_H

#include <vector>
#include <memory>
#include "order.h"


class OrderMatchingStrategy{


    private:


        void matchOrders(std::vector<std::shared_ptr<Order>> &a, std::vector<std::shared_ptr<Order>>&b);
        // redefine parameters






};











#endif