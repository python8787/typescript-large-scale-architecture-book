class UserService {

    getUserName(userId: number): string {

        console.log("UserService: Fetching user name...");

        if (userId === 1) {
            return "Alice";
        }

        return "Unknown User";
    }
}

const userService = new UserService();

const name = userService.getUserName(1);

console.log("User Name:", name);