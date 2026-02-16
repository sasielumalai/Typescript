
const user={
    name:"hit",
    email:"hit@gmail.com",
    isActive:true
}
//1.we can pass object as parameter{}
function createUser({name,isPaid}:{name:string,isPaid:boolean}){

}
//we can pass other value which not defined function parameter
let newUser={name:"sasi",isPaid:false,email:"h@hgmail.com"}
createUser(newUser)
//here not possible ,other value not defined value in func
// createUser({name:"sasi",isPaid:false,email:"h@hgmail.com"})

//2.we can declare function type is object 
function createCourse():{name:string,price:number}{
    return  {name:"reactjs",price:199}
}


/**type is custom data type used in object  */
type User={
    name:string,
    email:string;
    isActive:boolean
}
//  eg-- type Mystring=string
//para and fun both in user type manner
function createUsers(user:User):User{
 return {name:"",email:"",isActive:true}
}
createUsers({name:"",email:"",isActive:true})

//permanent,optional,value changes in object
type Emp={
    _id:string//compulsory value need(_ use this)
    name:string,
    email:string,
    isActive:boolean
    credCardDetails?:number //optional(? use this) not used no worry, somepermanent value we can't chnage

}
let myEmp:Emp={
    _id:"123",
    name:"sa",
    email:"sa@gmail.com",
    isActive:false
}
myEmp.name="re";//value change
// myEmp.id="4646";//it show error permanent value

//concat 3 object
type cardNumber={
    cardNum:string
}
type cardDate={
    cardDate:string
}
type credCardDetails=cardNumber & cardDate & {
    cvv:number
}





export {}