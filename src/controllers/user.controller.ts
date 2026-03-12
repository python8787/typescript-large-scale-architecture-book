import { UserService } from "../services/user.service"
import { Logger } from "../utils/logger"

export class UserController {

    private userService = new UserService()

    getAllUsers(): void {

        Logger.info("Controller: Request -> Get all users")

        const users = this.userService.getUsers()

        console.log(users)

    }

    getUserById(id: number): void {

        Logger.info(`Controller: Request -> Get user ${id}`)

        const user = this.userService.getUserById(id)

        console.log(user)

    }

}