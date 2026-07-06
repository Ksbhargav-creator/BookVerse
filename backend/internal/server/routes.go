package server

import "github.com/gin-gonic/gin"

func RegisterRoutes(router *gin.Engine) {
	//Defining endpoints and binding them to nil functions
	api := router.Group("/api/v1")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/signup", nil)
			auth.POST("/login", nil)
			auth.POST("/logout", nil)
		}

		books := api.Group("/books")
		{
			books.GET("", nil)
			books.GET("/:id", nil)
		}

		reviews := api.Group("/reviews")
		{
			reviews.POST("", nil)
			reviews.PATCH("/:id", nil)
			reviews.DELETE("/:id", nil)
		}

		users := api.Group("/users")
		{
			users.GET("/:id", nil)
			users.POST("/:id/follow", nil)
		}

		library := api.Group("/library")
		{
			library.GET("/library", nil)
			library.POST("/library/shelve", nil)
			library.PATCH("/library/:bookId/finish", nil)
		}
	}
}
