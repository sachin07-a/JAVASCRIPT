console.log("hi")

// CONDITIONALS

// if else -->only checks conditions (true/false,+,-,<,>,rest all operators)
// if else else-if
// -->for checking truthy and falsy values: console.log(!!value)

// if (true){
//     console.log("succeess")
// } else{
//     console.log("reject")
// }

let marks=90;

if(marks>=90){
    console.log("A grade");
} else if(marks>=75){
    console.log("B grade");
} else{
    console.log("c grade");
}
//--> if "if"-condition is true then it will not check the below else-if or else statements it only 
// checks else-if or else statements if and only "if" statement is false
// if else -->only checks conditions 



// SWITCH

//-->switch only checks the actual value
// switch(){}-->syntax

let markss=90;

switch(markss){
    case 90:
        console.log("A");
        break;
    case 85:
        console.log("B");
        break;
    case 80:
        console.log("C");
        break;
    case 60:
        console.log("D");
        break;  
    default:
        console.log("you are failed");
}

console.log("after switch case");

//-->LOOPS

// a. entry-control
// b. exit-control

//1.for loop
   //SYNTAX-- for(let start; end; change){}

   for(let i=0; i<50; i++){
    console.log("hlo")
   }

   for(let i=1; i<50; i++){
    console.log(i)
    console.log("hi")
   }
   // a.init-->b.condition-->c.execution-->d.change


//2.while loop(no end-goal)
 //SYNTAX-- while(condition){body change;}

let i=1;
while (i<50){
    console.log("hello");
    i++;
 }

let k=200;
while (k<30){
     console.log("hello");
     i++;     }

    
//3.do-while loop-->hamesha ek baar to chalunga (run's atleast once)
// in while and for condition is checked first then body is executed but in do-while body is 
// executed first

let m=0;
do {
    console.log("hlo");
    m++;    
} while(m<30);

// for loop-->for(start; end; change;){}
//                   1      2     4    3

// while loop-->while(start; end(not predictable); change;) {}
//                    1      2                       4       3
 
// do-while loop--> (start; end; change;) -->in this loop body will execute first

