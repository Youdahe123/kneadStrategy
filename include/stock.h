#ifndef STOCK_H
#define STOCK_H

#include <iostream>
#include <string>
#include <algorithm>
#include <cmath> 
#include <vector>





class Stock {

    public:

        Stock(std::string name = "", double price=0.0);

       


        void setName(std::string name); // sets name for stock
        void setPrice(double price); // sets price for stock
        std::string getName() const; // returns name of stock
        double getPrice() const; // returns price of stock


    private:

        std::string stockName;
        double priceStock;


};





#endif