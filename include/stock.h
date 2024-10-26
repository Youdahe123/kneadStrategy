#ifndef STOCK_H
#define STOCK_H

#include <iostream>
#include <string>
#include <algorithm>
#include <cmath> 
#include <vector>





class Stock {

    public:

        std::string stockName;
        double priceStock;



    private:

        void setName(std::string name); // sets name for stock
        void setPrice(double price); // sets price for stock
        std::string getName(); // returns name of stock
        double getPrice(); // returns price of stock




};





#endif