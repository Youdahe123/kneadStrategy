#ifndef CALENDAR_H
#define CALENDAR_H

#include <memory>
#include <string>
#include "apiClient.h"

void retrieveMarketCalendar(const std::string& api_key, const std::string& api_secret_key, const std::string& start, const std::string& end, const std::string& date_type);





#endif