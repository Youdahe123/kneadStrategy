#include <iostream>
#include <fstream>
#include <string>
#include "include/trader.h"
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
    string alpaca_key = read_secret("/run/secrets/alpaca_api_key");
    string alpaca_secret = read_secret("/run/secrets/alpaca_secret_key");

    const std::string base_url = "https://paper-api.alpaca.markets";
    cout << "ALPACA_API_KEY: " << alpaca_key << endl;
    cout << "ALPACA_SECRET_KEY: " << alpaca_secret << endl;


    Trader phillip(alpaca_key, alpaca_secret);

    Stock test_stock;
    test_stock.setName("AAPL");
    test_stock.setPrice(150.0);

    int buy_amount = 1;
    cout << "Placing a test buy order for the Alpaca paper trading API: " << test_stock.getName() << endl;
    phillip.buy(test_stock, buy_amount);

    int sell_amount = 1;
    cout << "Placing a test sell order for the Alpaca paper trading API: " << test_stock.getName() << endl;
    phillip.sell(test_stock, sell_amount);

    cout << "Stocks in phillip's portfolio are: " << endl;
    for (auto& stock : phillip.getStocks()){
        cout << stock.getName() << endl;
    }





    return 0;
}
