// BREAK and CONTINUE

 // a. break -->stops at specific value (loop ko tod do)
 // b. continue-->skips a specific value (skip the iteration)

for (let i=1; i<20; i++){
    if(i==15){
    continue;
   }
    console.log(i)
}

for (let j=1; j<20; j++){
    if(j==15){
    break;
   }
   console.log(j)
}

// Q1--prime numbers in btw 1-50

// for(let num=2; num<=50; num++){
//     let isPrime=true;
//     for(let i=2; i<num; i++){
//         if(num%i===0){
//             isPrime=false;
//             break;
//         }
//     }
//     if(isPrime){
//         console.log(num);
//     }
// }

// Q2-multiplication table

let number=19
for(let num =1; num <=10; num++){
    console.log(`${number}*${num}= ${number*num}`)
}

// Q3-patterns

for(let row=1; row<=5; row++){

    let pattern="";

    for(let i=1; i<=row; i++){
    pattern+="*";
    }
    console.log(pattern);
}

