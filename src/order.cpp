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



    return 0.0;
}


int Order::getQuantity(){


    return 0;

}


time_t Order::getTimestamp(){

    return time_t();


    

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

