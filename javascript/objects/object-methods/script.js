// Object-Methods

 let obj = {
    name: "sachin",
    age: 19,
    greet: function(){
        console.log("Hi im a method")
    }
 }
 //-->name and age are key-value pairs and greet is method not a key-value pair and return's nothing

 // 1.Object.entries()
 let userProfile = {
    username: "108.pixell",
    followers: 276,
    following: 407,
    posts: 1,
    isVerified: true,
 };
 let result = Object.entries(userProfile)
 console.log(result)

// 2.object.keys()
 let result1= Object.keys(userProfile)
 console.log(result1)

// 3.object.values()
 let result3 = Object.values(userProfile)
 console.log(result3)

// 4.object.freeze()
 let result4 = Object.freeze(userProfile)

 userProfile.username = "cyb7r";
 delete userProfile.followers
 console.log(userProfile) 