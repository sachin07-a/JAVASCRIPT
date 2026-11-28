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
    