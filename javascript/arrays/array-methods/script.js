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
 // that elements in array

  let qr=[2,9,3,1,4,6,0,7,8];
  let result = qr.slice(3,5);
  let results = qr.slice(3);
  let resultss = qr.slice(0);

  console.log(result);
  console.log(results);
  console.log(resultss);
  console.log(qr);

 // B. concat();--> joining two arrays;

  let ur= [1,3,22,33,43,32,23];
  let ur1= [433,65,332,21,121];

  let resultt = ur.concat(ur1);
  console.log(resultt);


 // C. map();-->ye kabhi bhi array ki length short(reduce) nhi kar skta(uses loops)
  let pts= [1,3,22,33,7,43,7,32,23];
  let pts1= pts.map(() => {
   return "hi";
  })
  console.log(pts1);

  let pts3= [1,3,22,33,7,7,43,7,32,23];
  let pts4= pts3.map((value)=>{
   return value;
  })
  console.log(pts4);

  let pts5= [1,3,22,33,7,7,43,7,32,23];
  let pts6= pts5.map((value)=>{
   return value===7;
  })
  console.log(pts6);


 // D.filter();-->filter can reduce the array length 
 
 let pt= [1,3,22,33,7,43,7,32,23];
 let ress = pt.filter((value,index) => {
   console.log(index);
   return value===7;
 });
 console.log(ress);

 let ptr=[1,2,3,4,2,3,1,5]
 let ptr1=ptr.filter((value,index)=>{
   return value===2;
 })
 console.log(ptr1)
  
 // E.flat();
  //flat -->by-default level-1 nested array ko hi flat kar sakta hai so 
   // to increase level in flat()
   // to access greater level arrays and put flat(Infinity) to access 
   // any level of array;

 let nestedArr= [1,2,3,4,[6,7,8,[12,13,14,[100,50,25]]]];
 nestedArr.map((value)=>{
    console.log(value)
 })
 let resss= nestedArr.flat(4);
 console.log(resss);

 

// 3.Single value return krte hain

 // A.find();-- single value return krta hai, finding a single value
  let pos= [21,5,624,1,2,5,3,4,23,5,43,]
  let ressss = pos.find((value)=>{
   return value===5;
  })
  console.log(ressss);

  let poss= [21,5,624,1,2,5,3,4,23,5,43,]
  let resssss = poss.find((value)=>{
   return value===1215;
  })
  console.log(resssss);

 // B.findindex()-->ye kisi bhi value ka index degaa
  let otp=[1,121,232,12,1123,543,676]
  let otps = otp.findIndex((value)=>{
   return value===1123;
  })
  console.log(otps)

  let otp1=[1,121,232,12,1123,543,676]
  let otp2 = otp1.findIndex((value)=>{
   return value===2;
  })
  console.log(otp2)

 // C.includes();-->check krega value is present or not and boolen return krta hai

 let otpp=[1,121,232,12,1123,543,676]
 let otpps = otpp.includes(676)
 console.log(otpps)

 let string="Hello people student or intern this side";
 let stringg= string.includes("Hello"); 
 console.log(stringg)

 // D.indexof();-->index return krega

 let string1="Hi, Hello people student or intern this side";
 let string2= string1.indexOf("Hello"); 
 console.log(string2)


 // E.join();

 let array= ["i","love","rakshu"]
 console.log(array.join())

 let array1= ["i", "have", "a", "huge", "crush", "on", "rakshita"]
 let array2= array1.join("-")
 console.log(array2)


 // F.reduce();-->ek bhi hoga to return true/false

 let prrr=[1,2,3,4,5,6,7,8,9,10];
 let rest= prrr.reduce((accumulator,value)=>{
   return (accumulator += value); 
 },0);
 
 console.log(rest)

 let prs=[1,2,3,4,5,6,7,8,9,10];
 let resu= prs.reduce((accumulator,value)=>{
   return (accumulator *= value); 
 },1);
 console.log(resu)

 
 // G.some();
 let abcd= ["priya","rakshita","chandu"];
 let abcd1= abcd.some((val)=>{
   return val==="priya";
 });
 console.log(abcd1);
 
 // H.every();
 let findName="priya";
 let acbd=["priya","rakshita","chandu"];
 let acdb=acbd.every((val)=>{
   return val.toLowerCase()=== findName.toLowerCase();
 });
 console.log(acdb);

 let findNameee="priya"
 let acbdd=["priya","priya","priya"];
 let acdbd= acbdd.every((val)=>{
   return val.toLowerCase()=== findNameee.toLowerCase();
 });
 console.log(acdbd)



 
