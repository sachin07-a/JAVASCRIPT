// ARRAYS-its a data-structure used to store multiple values in a single variable enclosed in -->[]
    // we can store anything in the array
console.log(typeof[]);

let names=["sahil","piyush","sachin"];
//            0       1         2
// Getting values from array: using indexing-->names[index]

console.log(names[1]);
console.log(names[2]);
console.log(names[0]);
console.log(names[4]); //-->undefined

// finding length of array--> .length

console.log(names.length);

let fruits = ["banana","mango","pine","avacado"];
console.log(fruits);

// BASIC METHODS OF ARRAY
    // a. push();-->adding value from last in a array
        fruits.push("grapes");
        console.log(fruits);

    // b. pop();-->removing value from the last
        fruits.pop("grapes");
        console.log(fruits);

    // c.shift();-->removing value from the start
        fruits.shift("");
        console.log(fruits);

    // d.unshift();-->adding value from the start in a array
        fruits.unshift("***");
        console.log(fruits);

    // e.length();-->giving length
        

let number=[1,4,3,22,6,5,443,24,55];
console.log(number.length);

console.log(number[0]);
console.log(number[1]);
console.log(number[2]);
console.log(number[3]);
console.log(number[4]);
console.log(number[5]);
console.log(number[6]);
console.log(number[7]);
console.log(number[8]);

// get all values from array;
    // TRAVERSING ON ARRAY

        for (let i=0; i<9; i++){
        console.log(number[i]);  // => this method is known as traversing a array using for loop
        }

        let num=[232,222,21,4,3,22,6,5,443,24,55];

        for (let i=0; i<num.length; i++){ // => if we dont know the size of the array
        console.log(num[i]);  
        }

        for(let i=0; i<=11; i++){
            if(num[i]%2===0){
                console.log(`${num[i]}is a even number`)
            }
        }
    
