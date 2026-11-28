// OBJECTS-{}--> key and value pair
let data = {
    key:"value"
}

let student1 = {
    name:"sachin",
    age:20,
    adress:"bidar"
}
let student2 = {
    name:"rakshita bhosle",
    age:19,
    adress:"bidar"
}

let studentsData = [student1, student2]
console.log(studentsData)
console.log(student1.name, student1.age, student1.adress)
console.log(student2.name, student2.age, student2.adress)
console.log(student1["name"])
console.log(student2["name"])

 // Accessibility
 //  1.dot-notation    -->console.log(student.key)
 //  2.bracket-notation-->console.log(student["key"])
 //   -->bracked notation is used for accessing dynamic values

 // Adding & updating a key
 // if we are updating a existing key it will replace your value 
  student1.sports= "Cricket"
  console.log(student1)

  student1.age= 19
  console.log(student1)

// NESTED-OBJECT

let student3 = {
    name:"sachin",
    age:20,
    status:"student",
    adress:{
        street: "main-rd",
        pincode: 585418,
        city: "dubalgundi",
        dist: "bidar",
        state: "karnataka"
    },
};

// safe-delete
    if(student3.age){
        delete student3.age
    }
    console.log(student3)

// ACCESSING ALL KEYS OF A OBJECT

let result = Object.keys(student3)
console.log(result)

for(let i=0; i<result.length; i++){
    console.log(result[i], student3[result[i]]);
}

// forEach()--> ye bhi callback accept krta hai bas return nhi krta kuch bhi 
    result.forEach((val)=>{
        console.log(val)
    })

// via for in

for(let keys in student3){
    console.log(keys,student3[keys]);
}