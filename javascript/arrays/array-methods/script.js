// ARRAY-METHODS (for  traversing a array);

let arr= [];

// 1.original array change krte hain(Mutating methods)
 // push();
 // pop();
 // shift();
 // unshift();

 // splice(); --> delete krna starting index se count tak
  let ar=[4,7,3,4,5,6,7,8,9];
 
  ar.splice(3,4);
  console.log(ar); 

  ar.splice(3);
  console.log(ar);

  ar.splice(3, ar.length);
  console.log(ar);
 
 // reverse();
  let arrr=[4,7,3,4,5,6,7,8,9];
  arrr.reverse();
  console.log(arrr);

 // sort();-->sort krna asscending aur descending mein;
  //-->sorts on the basis of ASCII-value;

  let prr = [1,7,3,2,2,3,4,1];
  prr.sort();
  console.log(prr);

  let str= ["Grapes",1 ,"grapes",10,"Apple",3,"apple",4,"Mango",5,"mango"];
  str.sort();
  console.log(str);

  //-->uppercase has lower-decimal value in ASCII and lowercase has higher-decimal value in ASCII

()=>{} //-->callback;
  // for ascending-order(a-b)
   let kr=[1,12,342,2,32,5,6,33,56,8]
   kr.sort((a,b) =>{
    return a-b;
   });
   console.log(kr);

   // for descending-order(b-a)
   let or=[1,12,342,2,32,5,6,33,56,8]
   or.sort((a,b) =>{
    return b-a;
   });
   console.log(or);

// 2.New array return krte hain(Non-Mutating methods)
 // A.slice();-->traversing from start-index to end index and returns 
 // that elements in array's
 

  let qr=[2,9,3,1,4,6,0,7,8];
  let result = qr.slice(3,5);
  let results = qr.slice(3);
  let resultss = qr.slice(0);

  console.log(result);
  console.log(results);
  console.log(resultss);
  console.log(qr);

 // B.concat();--> joining two arrays;

  let ur= [1,3,22,33,43,32,23];
  let ur1= [433,65,332,21,121];

  let resultt = ur.concat(ur1);
  console.log(resultt);


 // C.map();-->ye kabhi bhi array ki length short(reduce) nhi kar skta

  let pr=[1,3,22,33,43,7,32,23];
   //     let res= yr.map(()=>{
   //      return "HEY"; 
   //   })
    
   //   let res= yr.map((value)=>{
   //      return value; 
   //   })

   let res= yr.map((value,index)=>{
    console.log(index);
    return value===7; 
  })
   console.log(res);

 // D.filter();-->filter can reduce the array length 
 
 let pt= [1,3,22,33,7,43,7,32,23];
 let ress = pt.filter((value,index) => {
    console.log(index);
    return value===7;
 });
 console.log(ress);
  
 // E.flat();
  //flat -->by-default level-1 nested array ko hi flat kar sakta hai so to increase level in flat()
  // to access greater level arrays and put flat(Infinity) to access any level of array;

 let nestedArr= [1,2,3,4,[6,7,8,[12,13,14]]];
 nestedArr.map((value)=>{
    console.log(value)
 })
 
 let resss= nestedArr.flat(2);
 console.log(resss);

 





// 3.Single value return krte hain
 // find();
 // findindex();
 // includes();
 // indexof();
 // join();
 // reduce();
 // some();
 // every();

 
