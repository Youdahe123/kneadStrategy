package main

import (
	"log"
	//"fmt"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"

	"time"
)

func connectToDB() (*gorm.DB, error) {

	/*dockerDBUser := os.Getenv("MYSQL_USER")
	dbPassword := os.Getenv("MYSQL_PASSWORD")
	dbName := os.Getenv("MYSQL_DATABASE")
	*/
	dbHostOnDocker := "engine_mariadb"
	dockerDBUser := "trading_user"
	dbPassword := "trading_password"
	dbName := "trading_db"
	dsn := dockerDBUser + ":" + dbPassword + "@tcp(" + dbHostOnDocker + ":3306)/" + dbName + "?charset=utf8mb4&parseTime=True&loc=Local"

	var db *gorm.DB
	var err error

	// if the connection fails we retry it 15 times
	for i := 0; i < 15; i++ {
		db, err = gorm.Open(mysql.Open(dsn), &gorm.Config{})

		if err == nil {
			return db, nil
		}
		log.Printf("Database connection failed: %v", err)
		time.Sleep(5 * time.Second)
		// sleep for a few seconds before trying to connect again

	}

	return nil, err

}

func main() {
	// Need to setup environment variables for real db user and pass
	// Need to abstract this

	//var dsn string = "trading_user:trading_password@tcp(engine_mariadb:3306)/trading_db?charset=utf8mb4&parseTime=True&loc=Local"
	// change to :
	// dns := os.Getenv("DBCREDENTIALS")
	// when we setup real environment variables

	/* db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		// in case ping fails
		log.Fatalf("Failed to open db: %v", err)

	} else {
		log.Println("Opened Successfully")
	}

	_ = db

	*/

	db, err := connectToDB()
	if err != nil {
		log.Fatalf("Failed to open db: %v", err)
	} else {
		log.Println("Opened Successfully")
	}
	_ = db

}
