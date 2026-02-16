
//1.string
let  greetings:string="hello welcome";//error here
console.log(greetings)
//we can't do it 
// let mynum=6
// mynum.toUpperCase()
greetings.toLowerCase()//(.)--showstring function

//2.number

let userId:number=64746.9779;
userId.toFixed()

// option2
let empId=657658  //this more optimize it know this is num
empId.toFixed()
//boolean
let isLoggedIn:boolean=false
isLoggedIn.valueOf()

//any--typechecking not maintained,it accept any value
////not recommended
// let hero
// function getHero(){
//     return true
// }
// hero=getHero();
let hero:string;
function getHero(){
    return "hello"
}
hero=getHero();


export {}//error removed temp