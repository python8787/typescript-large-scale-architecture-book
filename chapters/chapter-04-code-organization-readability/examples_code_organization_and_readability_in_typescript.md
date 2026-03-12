# Code Organization and Readability in TypeScript — Examples

This section demonstrates simple examples showing how TypeScript improves code readability and organization. These examples are beginner-friendly and demonstrate good coding practices used in real-world TypeScript projects.

---

## Example 1: Poor Naming vs Clear Naming

Poor naming makes code difficult to understand.

### Bad Example

```ts
function calc(a: number, b: number) {
  return a * b
}

console.log(calc(5, 10))
```

### Problems

- Function name does not explain its purpose
- Parameter names are unclear
- Difficult for new developers to understand the logic

### Improved TypeScript Example

```ts
function calculateRectangleArea(width: number, height: number): number {
  return width * height
}

console.log(calculateRectangleArea(5, 10))
```

### Benefits

- Clear function name
- Descriptive parameter names
- Explicit return type

---

## Example 2: Using TypeScript Interfaces for Clarity

Using `any` hides the structure of data and makes code difficult to maintain.

### Bad Example

```ts
function printUser(user: any) {
  console.log(user.name)
  console.log(user.email)
}
```

### Improved TypeScript Example

```ts
interface User {
  name: string
  email: string
}

function printUser(user: User): void {
  console.log("User Name:", user.name)
  console.log("User Email:", user.email)
}

const user: User = {
  name: "Alice",
  email: "alice@example.com"
}

printUser(user)
```

### Benefits

- Clear data structure
- Strong typing
- Better IDE autocomplete
- Easier refactoring

---

## Example 3: Breaking Down Large Functions

Large functions become difficult to read and maintain.

### Bad Example

```ts
function processOrder(order: any) {
  let total = 0

  for (const item of order.items) {
    total += item.price * item.quantity
  }

  console.log("Order Total:", total)
}
```

### Improved TypeScript Example

```ts
interface OrderItem {
  price: number
  quantity: number
}

function calculateTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

function processOrder(items: OrderItem[]): void {
  const total = calculateTotal(items)
  console.log("Order Total:", total)
}
```

### Benefits

- Smaller reusable functions
- Clear separation of responsibilities
- Easier to test
- Easier to maintain

---

## Example 4: Organized Project Structure

A poorly structured project becomes harder to maintain as it grows.

### Poor Project Structure

```
src/
user.ts
order.ts
payment.ts
utils.ts
db.ts
```

### Improved Project Structure

```
src/
controllers/
services/
repositories/
models/
utils/
```

Example service implementation:

```ts
export class UserService {

  getUser(id: string): string {
    return `Fetching user with ID ${id}`
  }

}
```

### Benefits

- Easier navigation
- Clear separation of responsibilities
- Scalable architecture
- Better team collaboration

---

## Runnable TypeScript Example

Save the following file as:

```
readability-demo.ts
```

### Example Code

```ts
interface User {
  name: string
  email: string
}

interface OrderItem {
  name: string
  price: number
  quantity: number
}

function calculateRectangleArea(width: number, height: number): number {
  console.log("Calculating rectangle area")
  return width * height
}

function printUser(user: User): void {
  console.log("User Name:", user.name)
  console.log("User Email:", user.email)
}

function calculateTotal(items: OrderItem[]): number {

  console.log("Calculating order total")

  return items.reduce((sum, item) => {
    console.log(`Adding ${item.name}: ${item.price} x ${item.quantity}`)
    return sum + item.price * item.quantity
  }, 0)

}

function processOrder(items: OrderItem[]): void {

  const total = calculateTotal(items)

  console.log("Order Total:", total)

}

const area = calculateRectangleArea(5, 10)
console.log("Rectangle Area:", area)

const user: User = {
  name: "Alice",
  email: "alice@example.com"
}

printUser(user)

const orderItems: OrderItem[] = [
  { name: "Laptop", price: 1000, quantity: 1 },
  { name: "Mouse", price: 50, quantity: 2 }
]

processOrder(orderItems)
```

---

## Running the Example Locally

Initialize a project:

```bash
npm init -y
```

Install dependencies:

```bash
npm install typescript ts-node @types/node
```

Run the example:

```bash
npx ts-node readability-demo.ts
```

Expected output:

```
Calculating rectangle area
Rectangle Area: 50
User Name: Alice
User Email: alice@example.com
Calculating order total
Adding Laptop: 1000 x 1
Adding Mouse: 50 x 2
Order Total: 1100
```

---

## Key Takeaways

- Clear naming improves readability
- TypeScript interfaces make code self-documenting
- Smaller functions improve maintainability
- Good project structure supports scalable applications