import { User } from "../models/user.model"
import { Logger } from "../utils/logger"

export class UserRepository {

    private users: User[] = [
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" },
        { id: 3, name: "Charlie", email: "charlie@example.com" }
    ]

    getAllUsers(): User[] {

        Logger.info("Repository: Fetching all users")

        return this.users

    }

    getUserById(id: number): User | undefined {

        Logger.info(`Repository: Searching user with ID ${id}`)

        return this.users.find(user => user.id === id)

    }

}