#include "../include/socket.h"

void send_Json(const std::string& json_data) {
    CURL *curl;
    CURLcode res;
    int max_retries = 5;
    int attempt = 0;
    int delay_seconds = 3;  
    curl_global_init(CURL_GLOBAL_DEFAULT);

    while (attempt < max_retries) {
        curl = curl_easy_init();
        if (curl) {
            curl_easy_setopt(curl, CURLOPT_URL, "http://engine_engine:3000/data");
            curl_easy_setopt(curl, CURLOPT_POST, 1L);
            curl_easy_setopt(curl, CURLOPT_POSTFIELDS, json_data.c_str());

            struct curl_slist *headers = NULL;
            headers = curl_slist_append(headers, "Content-Type: application/json");
            curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);

            res = curl_easy_perform(curl);
            if (res == CURLE_OK) {
                std::cout << "Data sent successfully!" << std::endl;
                curl_slist_free_all(headers);
                curl_easy_cleanup(curl);
                break;  
            } else {
                std::cerr << "Attempt " << (attempt + 1) << " failed: " 
                          << curl_easy_strerror(res) << std::endl;
            }

            
            curl_slist_free_all(headers);
            curl_easy_cleanup(curl);

           
            attempt++;
            if (attempt < max_retries) {
                std::cout << "Retrying in " << delay_seconds << " seconds..." << std::endl;
                std::this_thread::sleep_for(std::chrono::seconds(delay_seconds));
            }
        }
    }

    if (attempt == max_retries) {
        std::cerr << "All attempts to send data failed." << std::endl;
    }

    curl_global_cleanup();
}
