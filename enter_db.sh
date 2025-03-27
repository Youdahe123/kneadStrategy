docker exec -it $(docker ps --filter "name=engine_mariadb" --format "{{.ID}}") \
    mariadb -hlocalhost -P3306 -utrading_user -ptrading_password trading_db




# temporary way that we will be using a database until we have a proper cloud database like AWS RDS 

# This is to test the database connection from the trading engine container 

# This is going to allow us to test injection of the JWT for alpaca id trade authentication 



#  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE);"


# the table schema:

### CREATE TABLE users (
#  id INT AUTO_INCREMENT PRIMARY KEY,
#  username VARCHAR(50) UNIQUE NOT NULL,
#  password_hash TEXT NOT NULL,
#  alpaca_id CHAR(36) UNIQUE NOT NULL
#);
###


### CREATE TABLE jwt_sessions (
#  token_id CHAR(36) PRIMARY KEY,
#  user_id INT NOT NULL,
#  token_hash TEXT NOT NULL,
#  expires_at DATETIME NOT NULL,
#  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
#  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
#);
###




###