import { UserRepository } from "../repositories/user.repository"
import { User } from "../models/user.model"
import { Logger } from "../utils/logger"

export class UserService {

    private userRepository = new UserRepository()

    getUsers(): User[] {

        Logger.info("Service: Getting users")

        return this.userRepository.getAllUsers()

    }

    getUserById(id: number): User | undefined {

        Logger.info("Service: Getting user by ID")

        return this.userRepository.getUserById(id)

    }

}