// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

let count = 0
for (let index = 0; index < 5; index++) {
    count++;
}
console.log(count)

while (count < 10) {
  count++;
}
console.log(count)

do {
      count++;
} while (count < 10); 

console.log(count)



let data = {name : "raja", age : 27}
let arr = [1,2,3,4]
let map = new Map([]);
map.set( "raja", 27)
for(let [key,value] of map){
  console.log(key, value)
}

// Write a es6 arrow function that will return a sum of number eg : sum(6) => return 1+2+3+4+5+6 