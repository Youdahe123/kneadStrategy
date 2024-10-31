#include <iostream>
#include <fstream>
#include <string>

using namespace std;

string read_secret(const std::string& filepath) {
    ifstream file(filepath);
    string secret;
    if (file.is_open()) {
        getline(file, secret);
        file.close();
    } else {
        cerr << "Unable to open secret file: " << filepath << endl;
    }
    return secret;
}

int main() {
    string alpaca_key = read_secret("/run/secrets/alpaca_api_key");
    string alpaca_secret = read_secret("/run/secrets/alpaca_secret_key");

    cout << "ALPACA_API_KEY: " << alpaca_key << endl;
    cout << "ALPACA_SECRET_KEY: " << alpaca_secret << endl;

    return 0;
}
