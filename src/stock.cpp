#include "stock.h"




void Stock::setName(std::string name){

    this->stockName = name;


}


void Stock::setPrice(double price){

    this->priceStock = price;
}

std::string Stock::getName(){

    return this->stockName;

}


double Stock::getPrice(){


    return this->priceStock;

}