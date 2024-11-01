#include "order.h"



std::string Order::getOrderType(){

    // get order type 
    return "";

}


int Order::getTrader_ID(){

    // get trader ID

    return 0;
}


double Order::getPrice(){



    // get price
}


int Order::getQuantity(){




}


time_t Order::getTimestamp(){




}



void Order::reduceQuantity(){




}



std::string Order::getOrderTypeString() const{

    if (orderType_ == OrderType::BUY){
        return "BUY";

    } else if (orderType_ == OrderType::SELL){
        return "SELL";
    }

return "UNKNOWN";

}



void Order::setOrderType(){




    
}

