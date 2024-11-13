cmake_minimum_required(VERSION 3.10)
project(EngineProject)

set(CMAKE_CXX_STANDARD 17)


find_package(Boost 1.74 REQUIRED COMPONENTS system thread)
if (NOT Boost_FOUND)
    message(FATAL_ERROR "Boost libraries not found!")
endif()

find_package(OpenSSL REQUIRED)
find_package(CURL REQUIRED)  

include_directories(${Boost_INCLUDE_DIRS})
include_directories(${OPENSSL_INCLUDE_DIR})
include_directories(${CURL_INCLUDE_DIRS})

include_directories(include)


set(SOURCES
    main.cpp
    src/socket.cpp
    src/trader.cpp
    src/stock.cpp
    src/order.cpp      
    src/apiClient.cpp  
    src/marketData.cpp
    src/calendar.cpp
    src/assets.cpp
    src/clock.cpp
    src/account.cpp
    
    
    
    
    
)


add_executable(testing ${SOURCES})


target_link_libraries(testing ${Boost_LIBRARIES} OpenSSL::SSL OpenSSL::Crypto ${CURL_LIBRARIES})
