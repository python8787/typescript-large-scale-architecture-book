/**
 TO RUN
 npx ts-node interface-example.ts
 *//

// Define an interface
interface User {
    id: number;
    name: string;
    email: string;
}

// Function using the interface
function printUser(user: User): void {
    console.log("Printing user information...");
    console.log("ID:", user.id);
    console.log("Name:", user.name);
    console.log("Email:", user.email);
}

// Create a user object
const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com"
};

printUser(user);