#include "../include/apiClient.h"
#include <boost/beast/core.hpp>
#include <boost/beast/http.hpp>
#include <boost/beast/version.hpp>
#include <boost/asio/connect.hpp>
#include <iostream>

namespace alpaca {
    namespace http = boost::beast::http;
    namespace net = boost::asio;

    ApiClient::ApiClient(const std::string& api_key, const std::string& secret_key)
        : api_key_(api_key), api_secret_key_(secret_key), host_("paper-api.alpaca.markets"), port_("443") {}

    http::response<http::string_body> ApiClient::sendGetRequest(const std::string& target) {
        try {
            net::io_context ioc;
            net::ip::tcp::resolver resolver(ioc);
            boost::beast::tcp_stream stream(ioc);

            auto const results = resolver.resolve(host_, port_);
            stream.connect(results);

            http::request<http::string_body> req{http::verb::get, target, 11};
            req.set(http::field::host, host_);
            req.set(http::field::user_agent, BOOST_BEAST_VERSION_STRING);
            req.set("APCA-API-KEY-ID", api_key_);
            req.set("APCA-API-SECRET-KEY", api_secret_key_);

            http::write(stream, req);

            boost::beast::flat_buffer buffer;
            http::response<http::string_body> res;
            http::read(stream, buffer, res);

            stream.socket().shutdown(net::ip::tcp::socket::shutdown_both);

            return res;

        } catch (const std::exception& e) {
            std::cerr << "Error in GET request: " << e.what() << std::endl;
            throw;
        }
    }

    http::response<http::string_body> ApiClient::sendPostRequest(const std::string& target, const std::string& body) {
        try {
            net::io_context ioc;
            net::ip::tcp::resolver resolver(ioc);
            boost::beast::tcp_stream stream(ioc);

            auto const results = resolver.resolve(host_, port_);
            stream.connect(results);

            http::request<http::string_body> req{http::verb::post, target, 11};
            req.set(http::field::host, host_);
            req.set(http::field::user_agent, BOOST_BEAST_VERSION_STRING);
            req.set("APCA-API-KEY-ID", api_key_);
            req.set("APCA-API-SECRET-KEY", api_secret_key_);
            req.body() = body;
            req.prepare_payload();

            http::write(stream, req);

            boost::beast::flat_buffer buffer;
            http::response<http::string_body> res;
            http::read(stream, buffer, res);

            stream.socket().shutdown(net::ip::tcp::socket::shutdown_both);

            return res;

        } catch (const std::exception& e) {
            std::cerr << "Error in POST request: " << e.what() << std::endl;
            throw;
        }
    }
}
