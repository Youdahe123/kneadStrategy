#ifndef ASSETS_H
#define ASSETS_H

#include <memory>
#include <string>
#include "apiClient.h"

void retrieveAllAssets(const std::string& api_key, const std::string& api_secret_key, const std::vector<std::string>& attributes, const std::string& status = "all", const std::string& asset_class = "us_equity");
void retrieveAssetsIdSymbol(const std::string& api_key, const std::string& api_secret_key, const std::string& assetIdSymbol);
void retrieveEntryRequirementsAssets(const std::string& api_key, const std::string& api_secret_key, const std::vector<std::string>& assets);





#endif