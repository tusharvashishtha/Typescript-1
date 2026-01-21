// interface user{
//     name : String,
//     age  : Number,

// }

// function userdetails(obj : user){
//     console.log(obj)
// }

// userdetails({name : "Tushar", age : 20})

//type + intersection
type a = {
    name : String,
    age : Number
}


type b = a & {
    getDetails(gender : String) : void
}


const details : b = {
    name : "Tushar",
    age : 20,
    getDetails(gender : String){
        console.log(gender)
        console.log(this.age , this.name)
    }
}
details.getDetails("Male");
