#include "../include/apiClient.h"
#include <boost/beast/core.hpp>
#include <boost/beast/http.hpp>
#include <boost/beast/version.hpp>
#include <boost/beast/ssl.hpp>
#include <boost/asio/connect.hpp>
#include <boost/asio/ssl/context.hpp>
#include <boost/asio/ssl.hpp>
#include <iostream>
#include "../include/socket.h"

namespace alpaca {
    namespace http = boost::beast::http;
    namespace net = boost::asio;
    namespace ssl = boost::asio::ssl;

    std::string base64_encode(const std::string& str) {
        static const char* base64_chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        std::string result;
        int val = 0, valb = -6;
        for (unsigned char c : str) {
            val = (val << 8) + c;
            valb += 8;
            while (valb >= 0) {
                result.push_back(base64_chars[(val >> valb) & 0x3F]);
                valb -= 6;
            }
        }
        if (valb > -6) result.push_back(base64_chars[((val << 8) >> (valb + 8)) & 0x3F]);
        while (result.size() % 4) result.push_back('=');
        return result;
    }

    ApiClient::ApiClient(const std::string& api_key, const std::string& secret_key, const std::string& host, const bool& base64_)
        : api_key_(api_key), api_secret_key_(secret_key), base64(base64_), host_(host), port_("443"), ssl_context_(net::ssl::context::sslv23_client) {
        
        ssl_context_.set_verify_mode(net::ssl::verify_none);
        ssl_context_.set_default_verify_paths();
    }

    
    std::string ApiClient::createAuthHeader() const {
        
        std::string credentials = api_key_ + ":" + api_secret_key_;
        return "Basic " + base64_encode(credentials);
        
    }

    bool ApiClient::authenticate(const std::string& target, const std::string& body, bool post) {
        try {
            if (post == true){
                    auto response = sendPostRequest(target, body);
                    send_Json(response.body());
                    
                if (response.result() == boost::beast::http::status::ok) {
                    std::cout << "Successfully authenticated user" << std::endl;
                    return true;
                } else {
                    std::cerr << "Failed to authenticate user" << std::endl;
                    return false;
                } 
            } else {
                auto response = sendGetRequest(target);
                send_Json(response.body());
            if (response.result() == boost::beast::http::status::ok) {
                std::cout << "Successfully authenticated user" << std::endl;
                return true;
            } else {
                std::cerr << "Failed to authenticate user" << std::endl;
                return false;
            }

            }
            
        } catch (const std::exception& e) {
            std::cerr << e.what() << std::endl;
            std::cerr << "Error running try block for authentication" << std::endl;
        }
        return false;
    }

    http::response<http::string_body> ApiClient::sendGetRequest(const std::string& target) {
        try {
            std::cout << "Starting GET request setup..." << std::endl;
            net::io_context ioc;
            ssl::stream<net::ip::tcp::socket> stream(ioc, ssl_context_);

            if (!SSL_set_tlsext_host_name(stream.native_handle(), host_.c_str())) {
                std::cerr << "Error: Failed to set SNI hostname" << std::endl;
                throw std::runtime_error("Failed to set SNI hostname");
            }
            std::cout << "SNI hostname set successfully." << std::endl;

            net::ip::tcp::resolver resolver(ioc);
            auto const results = resolver.resolve(host_, port_);
            if (results.empty()) {
                std::cerr << "Error: Failed to resolve host and port" << std::endl;
                throw std::runtime_error("Failed to resolve host and port");
            }
            std::cout << "Resolved host and port successfully." << std::endl;

            net::connect(stream.next_layer(), results.begin(), results.end());
            std::cout << "Connection established." << std::endl;

            try {
                stream.handshake(ssl::stream_base::client);
                std::cout << "SSL handshake completed successfully." << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error during SSL handshake: " << e.what() << std::endl;
                throw std::runtime_error("SSL handshake failed");
            }

            http::request<http::string_body> req{http::verb::get, target, 11};
            req.set(http::field::host, host_);
            req.set(http::field::user_agent, BOOST_BEAST_VERSION_STRING);
            if (base64){
                req.set(http::field::authorization, createAuthHeader());
            } else {
                req.set("APCA-API-KEY-ID", api_key_);
                req.set("APCA-API-SECRET-KEY", api_secret_key_);
            }
            
            std::cout << "Request prepared for GET request to: " << target << std::endl;

            try {
                http::write(stream, req);
                std::cout << "Request written successfully." << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error writing request: " << e.what() << std::endl;
                throw;
            }

            boost::beast::flat_buffer buffer;
            http::response<http::string_body> res;
            try {
                http::read(stream, buffer, res);
                std::cout << "Response received: " << res.result_int() << " - " << res.body() << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error reading response: " << e.what() << std::endl;
                throw;
            }

            if (stream.next_layer().is_open()) {
                boost::system::error_code error;
                stream.shutdown(error);
                if (error) {
                    if (error != boost::asio::error::eof && error.message() != "stream truncated") {
                        std::cerr << "Warning: Issue during SSL shutdown: " << error.message() << std::endl;
                    } else {
                        std::cout << "Stream truncated during SSL shutdown (not a critical issue atm)." << std::endl;
                    }
                }
                stream.next_layer().close(error);
                if (error) {
                    std::cerr << "Warning: Issue closing the stream: " << error.message() << std::endl;
                } else {
                    std::cout << "Stream closed successfully." << std::endl;
                }
            }

            return res;

        } catch (const std::exception& e) {
            std::cerr << "Error in GET request: " << e.what() << std::endl;
            throw;
        }
    }

    http::response<http::string_body> ApiClient::sendPostRequest(const std::string& target, const std::string& body) {
        try {
            std::cout << "Starting POST request setup..." << std::endl;
            net::io_context ioc;
            ssl::stream<net::ip::tcp::socket> stream(ioc, ssl_context_);

            if (!SSL_set_tlsext_host_name(stream.native_handle(), host_.c_str())) {
                std::cerr << "Error: Failed to set SNI hostname" << std::endl;
                throw std::runtime_error("Failed to set SNI hostname");
            }
            std::cout << "SNI hostname set successfully." << std::endl;

            net::ip::tcp::resolver resolver(ioc);
            auto const results = resolver.resolve(host_, port_);
            if (results.empty()) {
                std::cerr << "Error: Failed to resolve host and port" << std::endl;
                throw std::runtime_error("Failed to resolve host and port");
            }
            std::cout << "Resolved host and port successfully." << std::endl;

            net::connect(stream.next_layer(), results.begin(), results.end());
            std::cout << "Connection established." << std::endl;

            try {
                stream.handshake(ssl::stream_base::client);
                std::cout << "SSL handshake completed successfully." << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error during SSL handshake: " << e.what() << std::endl;
                throw std::runtime_error("SSL handshake failed");
            }

            http::request<http::string_body> req{http::verb::post, target, 11};
            req.set(http::field::host, host_);
            req.set(http::field::user_agent, BOOST_BEAST_VERSION_STRING);
            if (base64){
                req.set(http::field::authorization, createAuthHeader());
            } else {
                req.set("APCA-API-KEY-ID", api_key_);
                req.set("APCA-API-SECRET-KEY", api_secret_key_);
            }
            req.set(http::field::content_type, "application/json");
            req.body() = body;
            req.prepare_payload();
            std::cout << "Request prepared with body: " << body << std::endl;

            try {
                http::write(stream, req);
                std::cout << "Request written successfully." << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error writing request: " << e.what() << std::endl;
                throw;
            }

            boost::beast::flat_buffer buffer;
            http::response<http::string_body> res;
            try {
                http::read(stream, buffer, res);
                std::cout << "Response received: " << res.result_int() << " - " << res.body() << std::endl;
            } catch (const std::exception& e) {
                std::cerr << "Error reading response: " << e.what() << std::endl;
                throw;
            }

             if (stream.next_layer().is_open()) {
                boost::system::error_code error;
                stream.shutdown(error);
                if (error) {
                    if (error != boost::asio::error::eof && error.message() != "stream truncated") {
                        std::cerr << "Warning: Issue during SSL shutdown: " << error.message() << std::endl;
                    } else {
                        std::cout << "Stream truncated during SSL shutdown (not a critical issue atm)." << std::endl;
                    }
                }
                stream.next_layer().close(error);
                if (error) {
                    std::cerr << "Warning: Issue closing the stream: " << error.message() << std::endl;
                } else {
                    std::cout << "Stream closed successfully." << std::endl;
                }
            }

            return res;

        } catch (const std::exception& e) {
            std::cerr << "Error in POST request: " << e.what() << std::endl;
            throw;
        }
    }

} // namespace alpaca
