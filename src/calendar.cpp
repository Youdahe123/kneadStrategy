#include "../include/calendar.h"

void retrieveMarketCalendar(const std::string& api_key, const std::string& api_secret_key, const std::string& start, const std::string& end, const std::string& date_type){
    std::unique_ptr<alpaca::ApiClient> calendarClient;
    calendarClient = std::make_unique<alpaca::ApiClient>(api_key, api_secret_key, "broker-api.sandbox.alpaca.markets", true);
    


    std::string target = "/v1/calendar?start=" + start + "&end=" + end + "&date_type=" + date_type; 
    calendarClient->authenticate(target);

    
    
}



 