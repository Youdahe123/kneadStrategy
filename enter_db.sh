docker exec -it $(docker ps --filter "name=engine_mariadb" --format "{{.ID}}") \
    mariadb -hlocalhost -P3306 -utrading_user -ptrading_password trading_db




# temporary way that we will be using a database until we have a proper cloud database like AWS RDS 

# This is to test the database connection from the trading engine container 

# This is going to allow us to test injection of the JWT for alpaca id trade authentication 