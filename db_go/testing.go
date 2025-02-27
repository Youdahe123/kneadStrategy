package main

import (

	"log"
	//"fmt"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
	//"os"


)

func main() {
	// Need to setup environment variables for real db user and pass
	// Need to abstract this 
	
    var dsn string = "trading_user:trading_password@tcp(engine_mariadb:3306)/trading_db?charset=utf8mb4&parseTime=True&loc=Local"
	// change to :
	// dns := os.Getenv("DBCREDENTIALS")
	// when we setup real environment variables

	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		// in case ping fails
		log.Fatalf("Failed to open db: %v", err)

	} else {
		log.Println("Opened Successfully")
	}

	_ = db




}
