/**
 * Code Organization and Readability in TypeScript
 * Example file for book readers
 * Run using: npx ts-node readability_examples.ts
 */

/**
 * Create a project
 * npm init -y
 * 
 * Install TypeScript tools
 * npm install typescript ts-node @types/node
 * 
 * Run the file
 * npx ts-node readability_examples.ts
 * 
 * Expected Output
    ===== Code Organization and Readability Demo =====
        Calculating area for width=5 height=10
        Rectangle Area: 50

        User Details
        ------------
        ID: 1
        Name: Alice
        Email: alice@example.com

        Calculating order total...
        Item: Laptop -> 1000 x 1 = 1000
        Item: Mouse -> 50 x 2 = 100
        Item: Keyboard -> 80 x 1 = 80
        Order Total: 1180

        Fetching user with ID: 2
        Fetched User: { id: 2, name: 'Demo User', email: 'demo@example.com' }

    ===== Demo Completed Successfully ===== 
 */


console.log("===== Code Organization and Readability Demo =====")

/* ---------------------------------------------------
Example 1: Clear Naming
--------------------------------------------------- */

function calculateRectangleArea(width: number, height: number): number {
    console.log(`Calculating area for width=${width} height=${height}`)
    return width * height
}

const area = calculateRectangleArea(5, 10)
console.log("Rectangle Area:", area)


/* ---------------------------------------------------
Example 2: Using Interfaces for Clarity
--------------------------------------------------- */

interface User {
    id: number
    name: string
    email: string
}

function printUser(user: User): void {
    console.log("User Details")
    console.log("------------")
    console.log("ID:", user.id)
    console.log("Name:", user.name)
    console.log("Email:", user.email)
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com"
}

printUser(user)


/* ---------------------------------------------------
Example 3: Small Reusable Functions
--------------------------------------------------- */

interface OrderItem {
    name: string
    price: number
    quantity: number
}

function calculateItemTotal(item: OrderItem): number {
    const total = item.price * item.quantity
    console.log(`Item: ${item.name} -> ${item.price} x ${item.quantity} = ${total}`)
    return total
}

function calculateOrderTotal(items: OrderItem[]): number {
    console.log("\nCalculating order total...")

    let total = 0

    for (const item of items) {
        total += calculateItemTotal(item)
    }

    return total
}

function processOrder(items: OrderItem[]): void {
    const total = calculateOrderTotal(items)
    console.log("Order Total:", total)
}

const orderItems: OrderItem[] = [
    { name: "Laptop", price: 1000, quantity: 1 },
    { name: "Mouse", price: 50, quantity: 2 },
    { name: "Keyboard", price: 80, quantity: 1 }
]

processOrder(orderItems)


/* ---------------------------------------------------
Example 4: Simple Service Class (Project Organization)
--------------------------------------------------- */

class UserService {

    getUserById(id: number): User {

        console.log(`Fetching user with ID: ${id}`)

        return {
            id: id,
            name: "Demo User",
            email: "demo@example.com"
        }

    }

}

const userService = new UserService()

const fetchedUser = userService.getUserById(2)

console.log("\nFetched User:", fetchedUser)


console.log("\n===== Demo Completed Successfully =====")