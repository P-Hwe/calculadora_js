// Objects declaration 
const old_OperationText = document.querySelector("#old_operation");
const new_OperationText = document.querySelector("#new_operation");
const buttons = document.querySelectorAll("#button_container button");

class Calculator {
    constructor(old_OperationText, new_OperationText) {
        this.old_OperationText = old_OperationText;
        this.new_OperationText = new_OperationText;
        this.new_Operation = "";
    }

    // Add digit to calculator screen
    addDigit(digit) {
        // Check if number already has a dot
        if (digit === "." && this.new_OperationText.innerText.includes(".")) {
            return;
        }

        this.new_Operation = digit;
        this.updateScreen();
    }

    // process all calculator operations
    processOperation(operation) {
        // Check if current value is empty
        if (this.new_OperationText.innerText === "" && operation !== "C") {
            // Change operation
            if (this.old_OperationText.innerText !== "") {
                this.changeOperation(operation);
            }
            return;
        }

        // Get current and old values
        let operationValue;
        let old = +this.old_OperationText.innerText.split(" ")[0];
        let current = +this.new_OperationText.innerText;

        switch (operation) {
            case "+":
                operationValue = old + current;
                this.updateScreen(operationValue, operation, current, old);
                break;
            case "-":
                operationValue = old - current;
                this.updateScreen(operationValue, operation, current, old);
                break;
            case "x":
                operationValue = old * current;
                this.updateScreen(operationValue, operation, current, old);
                break;
            case "÷":
                if (current === 0) {
                    this.new_OperationText.innerText = "Syntax Error";
                    return;
                }
                else {
                    operationValue = old / current;
                    this.updateScreen(operationValue, operation, current, old);
                }
                break;
            case "DEL":
                this.processDelOperator();
                break;
            case "CE":
                this.processClearCurrentOperator();
                break;
            case "C":
                this.processClearOperator();
                break;
            case "=":
                this.processEqualOperator();
                break;
            default:
                return;
        }
    }

    // Change values of calculator screen
    updateScreen(
        operationValue = null,
        operation = null,
        current = null,
        old = null
    ) {
        if (operationValue === null) {
            // Corrigido: antes estava "this.currentOperation"
            this.new_OperationText.innerText += this.new_Operation;
        } else {
            // Check if value is zero, if is just add current value
            if (old === 0) {
                operationValue = current;
            }
            // Add current value to old
            this.old_OperationText.innerText = `${operationValue} ${operation}`;
            this.new_OperationText.innerText = "";
        }
    }

    // Change math operation
    changeOperation(operation) {
        const mathOperations = ["*", "-", "+", "/"];

        if (!mathOperations.includes(operation)) {
            return;
        }

        this.old_OperationText.innerText =
            this.old_OperationText.innerText.slice(0, -1) + operation;
    }

    // Delete a digit
    processDelOperator() {
        this.new_OperationText.innerText =
            this.new_OperationText.innerText.slice(0, -1);
    }

    // Clear current operation
    processClearCurrentOperator() {
        this.new_OperationText.innerText = "";
    }

    // Clear all operations
    processClearOperator() {
        this.new_OperationText.innerText = "";
        this.old_OperationText.innerText = "";
    }

    // Process an operation
    processEqualOperator() {
        let operation = this.old_OperationText.innerText.split(" ")[1];
        this.processOperation(operation);
    }
}

const calc = new Calculator(old_OperationText, new_OperationText);

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const value = e.target.innerText;

        if (+value >= 0 || value === ".") {
            calc.addDigit(value);
        } else {
            calc.processOperation(value);
        }
    });
});
