/**
 TO RUN
npx ts-node naming-example.ts
 *//


// Bad naming example
function calc(a: number, b: number): number {
    console.log("Running poorly named function...");
    return a + b;
}

const r = calc(5, 3);
console.log("Result:", r);


// Good naming example
function calculateTotalPrice(productPrice: number, taxAmount: number): number {
    console.log("Running clearly named function...");
    return productPrice + taxAmount;
}

const totalPrice = calculateTotalPrice(5, 3);
console.log("Total Price:", totalPrice);