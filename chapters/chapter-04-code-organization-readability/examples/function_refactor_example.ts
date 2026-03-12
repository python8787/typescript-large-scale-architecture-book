// Before refactoring
function processOrder(orderAmount: number) {

    console.log("Processing order...");

    const tax = orderAmount * 0.1;
    const total = orderAmount + tax;

    console.log("Order Amount:", orderAmount);
    console.log("Tax:", tax);
    console.log("Total:", total);
}

processOrder(100);


// After refactoring (better structure)

function calculateTax(amount: number): number {
    return amount * 0.1;
}

function calculateTotal(amount: number): number {
    const tax = calculateTax(amount);
    return amount + tax;
}

function printOrderSummary(amount: number): void {

    console.log("Processing order with refactored functions...");

    const tax = calculateTax(amount);
    const total = calculateTotal(amount);

    console.log("Order Amount:", amount);
    console.log("Tax:", tax);
    console.log("Total:", total);
}

printOrderSummary(100);