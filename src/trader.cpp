#include "trader.h"



Trader::Trader(const std::string& api_key, const std::string& api_secret_key){
    alpacaClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key);
    id = 0; 
}


int Trader::id_counter(){
    return ++id; // unique IDs for everyone

}

void Trader::buy(Stock, int amount){



}

void Trader::sell(Stock, int amount){



}



int Trader::getID(){


    return this->id;
}

const std::vector<std::shared_ptr<Order>>& Trader::getOrders(){


   
}

void Trader::addStock(Stock){




}



std::vector<Stock> TradeR::getStocks(){



    
}