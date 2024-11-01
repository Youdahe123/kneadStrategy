#ifndef ORDER_H
#define ORDER_H

#include <string>

enum class OrderType {
    BUY, 
    SELL
};

class Order{


    public:

        int trader_id;
        double price;
        int quantity;
        time_t timestamp;
        OrderType orderType_;
        std::string getOrderTypeString() const;

    private:


        std::string getOrderType();
        int getTrader_ID();
        double getPrice();
        int getQuantity();
        time_t getTimestamp();
        void reduceQuantity();
        void setOrderType();
        



};





#endif