#include "../include/calendar.h"

void retrieveMarketCalendar(const std::string& api_key, const std::string& api_secret_key){
    std::unique_ptr<alpaca::ApiClient> calendarClient;
    calendarClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);
    


    
    calendarClient->authenticate("/v1/calendar");

    
    
}



 