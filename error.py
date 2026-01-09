def calculator():
    print("Simple Calculator")
    print("Operations: +  -  *  /")

    num1 = input("Enter first number: ")
    num2 = input("Enter second number: ")
    op = input("Enter operation (+, -, *, /): ")

    # ❌ Pattern 1: Using value BEFORE null check
    value = float(num1)   # AST issue: possible None / empty string
    value2 = float(num2)  # AST issue: possible None / empty string

    # ❌ Pattern 2: Null check AFTER usage (wrong order)
    if num1 is None or num2 is None:
        print("Null input detected")

    # ❌ Pattern 3: Incomplete null check (checks only empty string)
    if num1 == "":
        print("Empty input")

    # ❌ Pattern 4: Missing return after detecting error
    if op is None:
        print("Operation is null")

    # ❌ Pattern 5: Unsafe arithmetic without guarding
    if op == "+":
        result = value + value2
    elif op == "-":
        result = value - value2
    elif op == "*":
        result = value * value2
    elif op == "/":
        result = value / value2   # ❌ no zero check
    else:
        result = None

    # ❌ Pattern 6: Using possibly None result
    print("Result is:", result + 0)  # AST: possible None dereference


calculator()
