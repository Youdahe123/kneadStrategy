#ifndef MARKETDATA_H
#define MARKETDATA_H


#include <string>
#include <memory>
#include <vector>
#include <iostream>
#include "apiClient.h"

class marketStock{


    public:


    marketStock(const std::string& api_key, const std::string& api_secret_key);
    void historicalAuctions(const std::vector<std::string>& symbols, const std::string& start, const std::string& end, const std::string& limit, const std::string& orientation);

    private:

    std::unique_ptr<alpaca::ApiClient> alpacaClient;  



};


class marketCrypto{



    
};

#endif 