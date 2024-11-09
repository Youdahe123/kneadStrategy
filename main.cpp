#include <iostream>
#include <fstream>
#include <string>
#include <chrono>
#include <thread>
#include "include/trader.h"
#include "include/authorization.h"
#include "include/marketData.h"


using namespace std;

string read_secret(const std::string& filepath) {
    ifstream file(filepath);
    string secret;
    if (file.is_open()) {
        getline(file, secret);
        file.close();
    } else {
        cerr << "Unable to open secret file: " << filepath << endl;
    }
    return secret;
}

int main() {
    try {

         string alpaca_key = read_secret("/run/secrets/alpaca_api_key");
        string alpaca_secret = read_secret("/run/secrets/alpaca_secret_key");

        cout << "error checkpoint 1" << endl;
        Trader phillip(alpaca_key, alpaca_secret);
        marketStock example(alpaca_key, alpaca_secret);

        
        
        
        cout << "error checkpoint 2" << endl;


        


        

       
        

        // we get a "wash trade detected" error which truncates stream and shuts down websocket if sell orders are too close to buy orders
        // Since c++ is super low latency our sell orders are happening within milliseconds of buy orders so for testing purposes only introduce 
        // Chrono library to delay sell orders


        // use time delay on this thread

        this_thread::sleep_for(chrono::seconds(20));


       

    } catch (const exception &e){
        cerr << e.what() << endl;
    }
   

    const std::string base_url = "https://paper-api.alpaca.markets";
    //cout << "ALPACA_API_KEY: " << alpaca_key << endl;
    //cout << "ALPACA_SECRET_KEY: " << alpaca_secret << endl;


   
    





    return 0;
}
