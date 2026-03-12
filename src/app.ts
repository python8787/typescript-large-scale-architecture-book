import { UserController } from "./controllers/user.controller"
import { AppConfig } from "./config/app.config"
import { Logger } from "./utils/logger"

Logger.info(`Starting ${AppConfig.appName}`)
Logger.info(`Environment: ${AppConfig.environment}`)

const userController = new UserController()

console.log("\nFetching all users...\n")

userController.getAllUsers()

console.log("\nFetching specific user...\n")

userController.getUserById(2)

Logger.info("Application finished")