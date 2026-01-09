function calculator() {
    console.log("Simple Calculator");
    console.log("Operations: +  -  *  /");

    const num1: string | null = prompt("Enter first number:");
    const num2: string | null = prompt("Enter second number:");
    const op: string | null = prompt("Enter operation (+, -, *, /):");

    // ❌ Pattern 1: Loose truthy check (ineffective guard)
    if (num1) {
        // looks like validation, but does nothing
    }

    // ❌ Pattern 2: Use-before-null-check (AST red flag)
    const a = Number(num1); // num1 may be null
    const b = Number(num2); // num2 may be null

    // ❌ Pattern 3: Recheck AFTER unsafe usage
    if (num1 === null) {
        console.log("num1 is null");
    }

    // ❌ Pattern 4: Contradictory rechecks
    if (num2 !== null) {
        console.log("num2 is not null");
    }

    if (num2 === null) {
        console.log("num2 is null");
    }

    // ❌ Pattern 5: Loose boolean condition
    if (num1 === "" || num2) {
        console.log("Invalid input detected");
        // num2 used as boolean → meaningless guard
    }

    // ❌ Pattern 6: Null check without control flow effect
    if (op === null) {
        console.log("Operation missing");
        // missing return / throw
    }

    let result: number | null = null;

    // ❌ Pattern 7: Incomplete guards
    if (op === "/" && b !== 0) {
        result = a / b;
    } else if (op === "/") {
        result = a / b; // division by zero still possible
    } else if (op === "+") {
        result = a + b;
    } else if (op === "-") {
        result = a - b;
    } else if (op === "*") {
        result = a * b;
    }

    // ❌ Pattern 8: Redundant recheck ignored
    if (result === null) {
        console.log("Result is null");
    }

    // ❌ Pattern 9: Unsafe non-null usage
    console.log("Final Result:", result! + 1); // forced non-null assertion
}

calculator();
