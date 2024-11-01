#include "stock.h"


Stock::Stock(std::string name = "", double price=0.0){
    this->stockName = name;
    this->priceStock = price;
}

void Stock::setName(std::string name){

    this->stockName = name;


}


void Stock::setPrice(double price){

    this->priceStock = price;
}

std::string Stock::getName() const{

    return stockName;

}


double Stock::getPrice() const{


    return priceStock;

}