function oddnum(n){
    let count = 0;
    for(let i=1;i<=n;i=i+2){
        console.log(i);
        count++;
    }return count;
} console.log(`Count of even numbers: ${count} $oddnum(20)`);

// map problem

let num = [10,20,30,40,50,60,70];
let mul = num.map(x=>x*2);
console.log(mul);

const nums = [1,2,3,4,5];
let updatedNum = nums.map((value)=>{ return value*2});
console.log(updatedNum);
console.log(nums);

let company = [
    {name:'Ram', age:23, gender:'Male'},
    {name:'Sam', age:21, gender:'Male'},
    {name:'Leela', age:23, gender:'Female'},
    {name:'Tara', age:23, gender:'Female'}
];
let female = company.map((values => values.gender=='Female'));
console.log(female);

let fem = company.filter((values => values.gender=='Female'));
console.log(fem);

let male = company.filter((values => values.gender=="Male"));
console.log(male);
