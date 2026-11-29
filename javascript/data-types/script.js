// PRIMITIVE-->strings, boolean, null, undefined, symbol, numbers
// REFERENCE-->arrays, objects, functions, date, map

 // primitive-example(uses stack-memory)
 let a =25;
 let b =a;
 b=50;
 console.log(a)
 console.log(b)

 // reference-example(uses heap-memory)
 let obj1= {
    name:"sachin",
    age:19,
 };
 let obj2 =obj1;
 console.log(obj2)