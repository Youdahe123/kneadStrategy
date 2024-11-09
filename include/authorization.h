#ifndef AUTHORIZATION_H
#define AUTHORIZATION_H


#include <memory>  
#include "apiClient.h"





// Handles operations pertaining to actually placing the orders through the API or Websocket
// The thing which maintains our portfolio as a whole 


    void authorize(const std::string& api_key, const std::string& api_secret_key);



#endif
