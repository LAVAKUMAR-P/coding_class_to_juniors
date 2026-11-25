

console.log(addNumbers.call({bouns:100},1,1));

function addNumbers(num1, num2) {
    this.bouns = this.bouns || 10
    return num1 + num2 + this.bouns;
}

const mutipleNumbers = (num1, num2) => num1 * num2;
// console.log(mutipleNumbers(1, 2))
// console.log(arguments[0],"outside")
// console.log(mutipleNumbers(arguments[0]))

function normalFunction() {
    console.log(arguments);
}

const arrowFunction = () => {
    console.log(arguments);
};

// normalFunction(10, 20); // Arguments object
// arrowFunction(10, 20);  // Inherits arguments from outer scope