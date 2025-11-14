// // // // // // // // // function greet(name = "Guest") {
// // // // // // // // //     console.log("Hello " + name);
// // // // // // // // // }

// // // // // // // // // greet(); // Hello Guest
// // // // // // // // // greet("Yabi"); // Hello Yabi
// // // // // // // // // aa();

// // // // // // // // // function aa(name ="yabi"){
// // // // // // // // //     console.log("hhgd"+ name);
// // // // // // // // // }


// // // // // // // // // function add(a,b){
// // // // // // // // //     return a+b;

// // // // // // // // // }
// // // // // // // // // console.log(add(5,10));

// // // // // // // // // function ss(n){
// // // // // // // // //     return n*n;
// // // // // // // // // }
// // // // // // // // // console.log(ss(5));

// // // // // // // // // function isAdult(age){
// // // // // // // // //     if(age>=18){
// // // // // // // // //         return true;
// // // // // // // // // //     }
// // // // // // // // // //     else{
// // // // // // // // // //         return false;
// // // // // // // // // //     }
// // // // // // // // // // }
// // // // // // // // // // console.log(isAdult(2));


// // // // // // // // // function getFullName(first, last) {
// // // // // // // // //     return first + " " + last;
// // // // // // // // // }

// // // // // // // // // console.log(getFullName("mhd", "yabi"));


// // // // // // // // // function bigger(a, b) {
// // // // // // // // //     if (a > b) {
// // // // // // // // //         return a;
// // // // // // // // //     } else {
// // // // // // // // //         return b;
// // // // // // // // //     }
// // // // // // // // // }
// // // // // // // // // console.log(bigger(85,59));


// // // // // // // // // function calculateBill(amount, tax){
// // // // // // // // //     return amount+tax;

// // // // // // // // // }
// // // // // // // // // console.log(calculateBill(25,5));


// // // // // // // // function welcome(name = "Guest") {
// // // // // // // //     return "Hello " + name;
// // // // // // // // }

// // // // // // // // console.log(welcome("yabi"));



// // // // // // // const multiply = (a, b) => a * b;

// // // // // // // console.log(multiply



// // // // // // // function check(num){
// // // // // // //     if(num %2===0){
// // // // // // //         return "even"
// // // // // // //     }
// // // // // // //     else{
// // // // // // //         return "odd"
// // // // // // //     }
// // // // // // // }
// // // // // // // console.log(check(10))



// // // // // // const a = ()=> {
// // // // // //     const c = 30
// // // // // //     console.log(c);
// // // // // // }
// // // // // // a()


// // // // // // let c = 40
// // // // // // console.log(c);


// // // // // // let d=90
// // // // // // console.log(d);
// // // // // // const u=90

// // // // // // console.log(u);

// // // // // function outer() {
// // // // //   let name = "Yabi";

// // // // //   function inner() {
// // // // //     console.log("Hello " + name);
// // // // //   }

// // // // //   return inner;
// // // // // }

// // // // // const fn = outer(); // outer() runs and returns 'inner'
// // // // // fn(); // Output: Hello Yabi

// // // // let fruits = ["apple", "banana", "mango"];

// // // // for (let item of fruits) {
// // // //     console.log(item);
// // // // }
// // // // for (let i = 1; i <= 5; i++) {
// // // //     if (i === 3) continue;
// // // //     console.log(i);
// // // // }
// // // //  for(i=1;i<=10;i++){
// // // //     console.log(i);
    
// // // //  }
// // // //  for (let i = 1; i <= 20; i++) {
// // // //   if (i % 2 === 0) {
// // // //     console.log(i);
// // // //   }
// // // // }

// // // let i = 1

// // // while(i<=5){
// // //     console.log(i);
// // //     i++;

// // // }
// // // let i = 5;

// // // do {
// // //     console.log(i);
// // //     i--;
// // // } while (i >= 1);

// // // let names = ["Yabi", "Safa", "Irfal", "Nihal"];
// // // for(let ot of names){
// // //     console.log(ot);
    
// // // }
// // let sum = 0;

// // for (let i = 1; i <= 10; i++) {
// //   sum = sum + i;  // or sum += i;
// // }

// // console.log(sum);


// // for (let i = 1; i <= 10; i++) {
// //   console.log("5 x " + i + " = " + (5 * i));
// // }


// for(i=1;i<=10;i++){
//     if(i==5){
//         console.log("helllo");
        

//     }
//     console.log(i);
// }
// for (let i = 1; i <= 10; i++) {
//     if (i === 7) break;
//     console.log(i);
// }


function abc (x) {
    
    return function (y) {
        return x+y
    }
}

const g = abc(10)
console.log(g(10));



