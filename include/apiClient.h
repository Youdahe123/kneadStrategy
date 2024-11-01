#ifndef API_CLIENT_H
#define API_CLIENT_H

#include <boost/beast.hpp>
#include <boost/asio.hpp>
#include <string>

namespace alpaca {
    namespace http = boost::beast::http;
    namespace net = boost::asio;

class ApiClient {

    public:


        ApiClient(const std::string& api_key, const std::string& api_secret_key){

            boost::beast::http::response<boost::beast::http::string_body> sendGetRequest(const std::string& target);

            boost::beast::http::response<boost::beast::http::string_body> sendPostRequest(const std::string& target, const std::string& body);





        }


    private:

        std::string api_key_;
        std::string api_secret_key_;
        std::string host_;
        std::string port_;


};
}


#endif