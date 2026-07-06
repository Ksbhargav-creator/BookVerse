package backend

import (
	"github.com/Ksbhargav-creator/BookVerse/backend/internal/server"
	"github.com/gin-gonic/gin"
)

func main() {
	router := gin.Default()

	server.RegisterRoutes(router)

	err := router.Run(":8080")
	if err != nil {
		return
	}
}
