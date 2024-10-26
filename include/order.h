#ifndef ORDER_H
#define ORDER_H

#include <string>



class Order{


    public:

        int trader_id;
        double price;
        int quantity;
        time_t timestamp;
        OrderType ordertype;


    private:


        std::string getOrderType();
        int getTrader_ID();
        double getPrice();
        int getQuantity();
        time_t getTimestamp();
        void reduceQuantity();
        OrderType getOrderType();
        void setOrderType();



};





#endif