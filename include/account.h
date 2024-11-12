#ifndef ACCOUNT_H
#define ACCOUNT_H

#include <string>
#include <memory>
#include <vector>
#include "apiClient.h"



void getAllAccounts(std::string api_key, std::string api_secret);
bool createAnAccount(std::string api_key, std::string api_secret, std::string account_type);
 




#endif 