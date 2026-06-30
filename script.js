// Get Elements

const display = document.getElementById("display");
const history = document.getElementById("history");

const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const clearBtn = document.getElementById("clear");
const deleteBtn = document.getElementById("delete");
const equalBtn = document.getElementById("equal");


// Append Numbers
numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        display.value += button.innerText;

    });

});

// Append Operators

operatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        const operator = button.innerText;

        const lastChar = display.value.slice(-1);

        // Prevent two operators together
        if ("+-×÷%−".includes(lastChar)) {

            return;

        }

        display.value += operator;

    });

});

// AC Button
clearBtn.addEventListener("click", () => {

    display.value = "";

    history.innerText = "";

});


// Delete Button

deleteBtn.addEventListener("click", () => {

    display.value = display.value.slice(0, -1);

});

// Calculate Result
equalBtn.addEventListener("click", calculate);

function calculate() {

    if (display.value === "") return;

    let expression = display.value;

    history.innerText = expression;

    expression = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/%/g, "/100");

    try {

        let result = eval(expression);

        if (!isFinite(result)) {

            display.value = "Error";

            return;

        }

        display.value = result;

    }

    catch {

        display.value = "Invalid";

    }

}


document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {

        display.value += key;

    }

    // Decimal
    else if (key === ".") {

        display.value += ".";

    }

    // Operators
    else if (key === "+") {

        display.value += "+";

    }

    else if (key === "-") {

        display.value += "−";

    }

    else if (key === "*") {

        display.value += "×";

    }

    else if (key === "/") {

        event.preventDefault();

        display.value += "÷";

    }

    else if (key === "%") {

        display.value += "%";

    }

    // Enter
    else if (key === "Enter") {

        event.preventDefault();

        calculate();

    }

    // Backspace
    else if (key === "Backspace") {

        display.value = display.value.slice(0, -1);

    }

    // Escape
    else if (key === "Escape") {

        display.value = "";

        history.innerText = "";

    }

});