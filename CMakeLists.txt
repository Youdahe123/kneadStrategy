cmake_minimum_required(VERSION 3.10)
project(EngineProject)

set(CMAKE_CXX_STANDARD 17)

find_package(Boost REQUIRED COMPONENTS system thread) 

add_executable(testing main.cpp)
target_link_libraries(testing Boost::system Boost::thread) 
