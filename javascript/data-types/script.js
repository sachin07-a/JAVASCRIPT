// PRIMITIVE-->strings, boolean, null, undefined, symbol, numbers
// REFERENCE-->arrays, objects, functions, date, map

 // primitive-example(uses stack-memory)
 let a =25;
 let b =a;
 b=50;
 console.log(a)
 console.log(b)

 // reference-example(uses heap-memory)
 let ob1= {
    name:"sachin",
    age:19,
 };
 let ob2 =ob1;
 console.log(ob2)

 // spread-operator--> ... --> refrence ki saari VALUES ko copy krna
 //  spread-operator changes the reference adress in heap memory to change the particular
 //  info using obj1 in obj2 without changing that particualr info in obj1

 let obj1= {
    name:"sachin",
    age:19,
 };
 let obj2= {...obj1};
 obj2.name= "aryan"
 
 console.log("obj1",obj1);
 console.log("obj2",obj2);

 // DEEP-COPY vs SHALLOW-COPY

 // shallow-copy--> level-1 copy
 let ptr= {
    name: "sachin",
    age: 19,
    adress: {
        street: "gumpa",
        city: "bidar"
    },
 };
 let ptr1 = {...ptr};
 ptr1.name= "rakshita"
 ptr1.adress.city= "bhalki"

 console.log(ptr)
 console.log(ptr1)
 console.log(hello)