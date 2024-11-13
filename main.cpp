#include <iostream>
#include <fstream>
#include <string>
#include <chrono>
#include <thread>
#include "include/trader.h"
#include "include/marketData.h"
#include "include/calendar.h"
#include "include/assets.h"
#include "include/clock.h"
#include "include/account.h"
#include "include/socket.h"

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

        string alpaca_key_broker = read_secret("/run/secrets/alpaca_api_key_broker");
        string alpaca_secret_broker = read_secret("/run/secrets/alpaca_secret_key_broker");
        string alpaca_key_trader = read_secret("/run/secrets/alpaca_api_key_trader");
        string alpaca_secret_trader = read_secret("/run/secrets/alpaca_secret_key_trader");

        // cout << "error checkpoint 1" << endl;
        // Trader phillip(alpaca_key_broker, alpaca_secret_broker);

        // phillip.listOpenPositionsAccount("bef94636-8ca5-445f-a538-1991d81f2afe");
        
        
        // cout << "error checkpoint 2" << endl;
        // marketStock example(alpaca_key_trader, alpaca_secret_trader);

        // cout << "error checkpoint 3" << endl;
        // vector<string> exampleSymbols = {"AAPL", "GOOG"};
        // example.historicalAuctions(exampleSymbols, "2024-11-05", "2024-11-07", "10", "asc");


       // cout << "calendar" << endl;

       // retrieveMarketCalendar(alpaca_key_broker, alpaca_secret_broker, "2022-01-01", "2022-01-28", "trading");
        

       // cout << "assets retrieval: " << endl;

       // retrieveAllAssets(alpaca_key_broker, alpaca_secret_broker, {"ptp_no_exception", "ipo"});
        
       // retrieveAssetsIdSymbol(alpaca_key_broker, alpaca_secret_broker, "AAPL");
        
       // retrieveEntryRequirementsAssets(alpaca_key_broker, alpaca_secret_broker, {"AAPL", "AMZN", "SPY"});


       
       // cout << "testing clock: " << endl;

       // getMarketClockInfo(alpaca_key_broker, alpaca_secret_broker);
        

        // we get a "wash trade detected" error which truncates stream and shuts down websocket if sell orders are too close to buy orders
        // Since c++ is super low latency our sell orders are happening within milliseconds of buy orders so for testing purposes only introduce 
        // Chrono library to delay sell orders

        // cout << "Open Account Positions" << endl;

        

        // use time delay on this thread



        // getAllAccounts(alpaca_key_broker, alpaca_secret_broker);


        std::string json_data = "{\"symbol\": \"AAPL\", \"price\": 150.25}";

        send_Json(json_data);




        this_thread::sleep_for(chrono::seconds(20));




       

    } catch (const exception &e){
        cerr << e.what() << endl;
    }
   

    // const std::string base_url = "https://paper-api.alpaca.markets";
    //cout << "ALPACA_API_KEY: " << alpaca_key << endl;
    //cout << "ALPACA_SECRET_KEY: " << alpaca_secret << endl;


   
    





    return 0;
}
