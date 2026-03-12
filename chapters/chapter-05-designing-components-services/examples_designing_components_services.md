# Chapter 5 Examples: Designing Components and Services in TypeScript

This section provides simple examples demonstrating how components and services are designed in a TypeScript application. These examples are intentionally simple so beginners and non-technical readers can understand the architecture concepts.

All examples can be executed locally using Node.js and TypeScript.

---

# Example 1: Simple Service Component

## Explanation

A service is responsible for handling business logic.  
Instead of writing logic directly inside controllers or application entry points, we move the logic into a dedicated service class.

This improves:

- Code organization
- Reusability
- Maintainability

In this example, we create a simple `UserService` that returns user information.

---

## TypeScript Example

File: `simple-service-example.ts`

```ts
class UserService {

    getUserName(userId: number): string {
        console.log("UserService: Fetching user name");

        if (userId === 1) {
            return "Alice";
        }

        return "Unknown User";
    }

}

const userService = new UserService();

const name = userService.getUserName(1);

console.log("User name:", name);
```

---

## Expected Output

```
UserService: Fetching user name
User name: Alice
```

---

# Example 2: Separating Controller and Service

## Explanation

In real applications, controllers handle requests while services handle business logic.

Controller responsibilities:

- Receive input
- Call service methods
- Return results

Service responsibilities:

- Process business logic
- Access data if needed

This separation improves scalability and maintainability.

---

## TypeScript Example

File: `controller-service-example.ts`

```ts
class ProductService {

    getProductPrice(productId: number): number {
        console.log("ProductService: Getting product price");

        if (productId === 100) {
            return 500;
        }

        return 0;
    }

}

class ProductController {

    private productService: ProductService;

    constructor() {
        this.productService = new ProductService();
    }

    getProduct(productId: number) {

        console.log("ProductController: Handling request");

        const price = this.productService.getProductPrice(productId);

        console.log("Product price:", price);
    }

}

const controller = new ProductController();

controller.getProduct(100);
```

---

## Expected Output

```
ProductController: Handling request
ProductService: Getting product price
Product price: 500
```

---

# Example 3: Using Interfaces for Services

## Explanation

One powerful feature of TypeScript is the ability to define **interfaces**.  
Interfaces define a contract that classes must follow.

Benefits:

- Loose coupling
- Easier testing
- Replace implementations easily

In this example, we define a `NotificationService` interface.

---

## TypeScript Example

File: `interface-service-example.ts`

```ts
interface NotificationService {

    send(message: string): void;

}

class EmailNotificationService implements NotificationService {

    send(message: string): void {
        console.log("Sending Email:", message);
    }

}

class SMSNotificationService implements NotificationService {

    send(message: string): void {
        console.log("Sending SMS:", message);
    }

}

const emailService: NotificationService = new EmailNotificationService();

emailService.send("Welcome to our platform");
```

---

## Expected Output

```
Sending Email: Welcome to our platform
```

---

# Example 4: Reusable Utility Component

## Explanation

Utility components provide reusable functionality used across multiple modules.

Examples include:

- Logging
- Validation
- Formatting
- Configuration management

In this example, we create a reusable logger utility.

---

## TypeScript Example

File: `logger-utility-example.ts`

```ts
class Logger {

    log(message: string): void {
        console.log("[LOG]", message);
    }

    error(message: string): void {
        console.error("[ERROR]", message);
    }

}

const logger = new Logger();

logger.log("Application started");

logger.error("Something went wrong");
```

---

## Expected Output

```
[LOG] Application started
[ERROR] Something went wrong
```

---

# Summary

These examples demonstrate key concepts in designing components and services:

- Moving business logic into services
- Separating controllers from services
- Using interfaces for abstraction
- Creating reusable utility components

These practices help developers build scalable and maintainable TypeScript applications.