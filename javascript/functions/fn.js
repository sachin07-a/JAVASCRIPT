// FUNCTIONS

function greet(){
    console.log("Hey good morning");
}
greet(); //-->function call

function quotee(){
    console.log("money isn't everything")
}
quotee();

function quote(){
    let name = "sachin";
    console.log(`Hey ${name} good afternoon`)
}
quote();

// Q1- make a function which accepts two values and gives their sum

function sum(num1 , num2){
    let  result= num1+num2;
    console.log(result);
}
sum(20,10);
sum(201,2819);

function sumzn(n1 , n2){
    let result= n1+n2;
    console.log(result);
}
sumzn(1212,222)

function multi(m1 , m2){
    let result= m1*m2;
    console.log(result);
}
multi(23,87);

 // PARAMETERS-->dynamic arguements or values which we assigning
 // arguements-->for parameters we are assigning value
 // return--> 

function mult(m1 , m2){
    let result= m1*m2;
    return result; //-->after this return line nothing is executed or printed;
}
console.log(mult(20,87));

function summ(num1 , num2){
    let result = num1+num2;
    return result;
}

let sum1= summ(212,212);
console.log(sum1);

console.log(summ(232,323));


// TYPES OF FUNCTION

 // before ES-6 (old functions)
    // a.function statement
    function greeet(){
    console.log("Hey good morning");
    }
    greeet();

    // b.function expression
    let greeeet= function(){
        console.log("hey good morning");
    }
    greeeet();

    // c.anonymous function
    // function(){
    //      console.log("hey good morning");
    //  }
    // greeeet();

 // after ES-6
    // a. fat arrow function
        ()=>{};

        let ice= ()=>{console.log("jjk")};
        ice();

    // b. fat arrow with implicit function

        let abcd= ()=>10;
        let res = abcd();
        console.log(res);

        let summm= (n1,n2)=>n1+ n2;
        let resu = summm(20,40);
        console.log(resu);

    // c.with one param
        let xyz=(x) =>x;
        let resul = xyz(264);
        console.log(resul);

    // IIFE-immediately  invoked function
        (function(){console.log("hi");})(); //-->()();

 

