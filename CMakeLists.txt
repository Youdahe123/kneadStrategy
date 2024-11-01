cmake_minimum_required(VERSION 3.10)
project(EngineProject)

set(CMAKE_CXX_STANDARD 17)


find_package(Boost REQUIRED COMPONENTS system thread)
if (NOT Boost_FOUND)
    message(FATAL_ERROR "Boost libraries not found!")
endif()


include_directories(include)


set(SOURCES
    main.cpp
    src/trader.cpp
    src/stock.cpp
    src/order.cpp      
    src/apiClient.cpp  
    src/client.cpp
    src/environment.cpp
    src/limitOrder.cpp 
    src/marketOrder.cpp 
    src/orderBook.cpp 
    src/orderFactory.cpp 
    src/orderMS.cpp 
    src/priceTimeOrderMS.cpp 
    
)


add_executable(testing ${SOURCES})


target_link_libraries(testing Boost::system Boost::thread)
