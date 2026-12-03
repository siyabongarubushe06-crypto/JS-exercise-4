// TODO: Create a function that validates user input
function validateAge(age) {
    if (typeof age !== "number") {
        throw new TypeError("Age must be a number");
    }
    if (age < 0 || age > 120) {
        throw new RangeError("Age must be between 0 and 120");
    }
    return true;
}

function safeValidateAge(age) {
    try {
        validateAge(age);
        console.log("Valid age:", age);
    } catch (error) {
        console.log(error.name + ": " + error.message);
    } finally {
        console.log("Validation finished for:", age);
    }
}

safeValidateAge(25);
safeValidateAge("twenty");
safeValidateAge(150);


// TODO: Create a function that demonstrates multiple error types
function demonstrateErrors(type) {
    try {
        if (type === "reference") {
            console.log(undefinedVariable);       
        } else if (type === "type") {
            const num = 5;
            num();                                
        } else if (type === "range") {
            const arr = new Array(-1);            
        } else if (type === "custom") {
            throw new Error("This is a custom error");
        } else {
            console.log("No error for type:", type);
        }
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
}

demonstrateErrors("reference");
demonstrateErrors("type");
demonstrateErrors("range");
demonstrateErrors("custom");
demonstrateErrors("none");


// TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
    capitalize: function (text) {
        if (typeof text !== "string" || text.length === 0) {
            throw new TypeError("Please pass a non-empty string");
        }
        return text[0].toUpperCase() + text.slice(1).toLowerCase();
    },
    reverse: function (text) {
        return text.split("").reverse().join("");
    },
    countWords: function (text) {
        return text.trim().split(" ").length;
    },
    isPalindrome: function (text) {
        const cleaned = text.toLowerCase();
        return cleaned === cleaned.split("").reverse().join("");
    }
};

console.log(stringHelpers.capitalize("javaSCRIPT"));   
console.log(stringHelpers.reverse("Hello"));               
console.log(stringHelpers.countWords("I love coding"));    
console.log(stringHelpers.isPalindrome("level"));          

try {
    stringHelpers.capitalize("");
} catch (error) {
    console.log(error.name + ": " + error.message);
}


// TODO: Create helper functions for array operations
const arrayHelpers = {
    sum: function (arr) {
        let total = 0;
        for (const item of arr) {
            total += item;
        }
        return total;
    },
    average: function (arr) {
        if (arr.length === 0) {
            throw new Error("Cannot calculate the average of an empty array");
        }
        return arrayHelpers.sum(arr) / arr.length;
    },
    max: function (arr) {
        let highest = arr[0];
        for (const item of arr) {
            if (item > highest) {
                highest = item;
            }
        }
        return highest;
    },
    removeDuplicates: function (arr) {
        const unique = [];
        for (const item of arr) {
            if (!unique.includes(item)) {
                unique.push(item);
            }
        }
        return unique;
    }
};

const sampleNumbers = [4, 8, 15, 15, 16, 23, 42];

console.log(arrayHelpers.sum(sampleNumbers));               // 123
console.log(arrayHelpers.average(sampleNumbers));           // 17.571428571428573
console.log(arrayHelpers.max(sampleNumbers));               // 42
console.log(arrayHelpers.removeDuplicates(sampleNumbers));  // [4, 8, 15, 16, 23, 42]

try {
    arrayHelpers.average([]);
} catch (error) {
    console.log(error.name + ": " + error.message);
}