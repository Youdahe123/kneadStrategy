#ifndef API_CLIENT_H
#define API_CLIENT_H

#include <boost/beast.hpp>
#include <boost/asio.hpp>
#include <boost/asio/ssl/context.hpp>
#include <boost/beast/core/detail/base64.hpp>
#include <string>

namespace alpaca {
    namespace http = boost::beast::http;
    namespace net = boost::asio;

    class ApiClient {


        
    public:


        ApiClient(const std::string& api_key, const std::string& api_secret_key, const std::string& host, const bool& base64_);

        std::string createAuthHeader() const;
        bool authenticate(const std::string& target = "/v1/accounts", const std::string& body = "empty", bool post = false);

        http::response<http::string_body> sendGetRequest(const std::string& target);
        http::response<http::string_body> sendPostRequest(const std::string& target, const std::string& body);

    private:
        std::string api_key_;
        std::string api_secret_key_;
        std::string host_;
        std::string port_;
        net::ssl::context ssl_context_; // allows us to use https since alpaca paper trading is https endpoints only
        const bool& base64;
    };
}

#endif
