//any in function parameter and important of type
//num is any , it occur problem,that maybe num or string write type
/* num func*/
function addTwo(num:number){
 
   // num.toUpperCase
    return num+2
}
addTwo(5)
// addTwo("5")

/*string fun */
function getUpper(val:string){
    return val.toUpperCase()
}

// getUpper(5)  --if u use any , the  value maybee num but expect string val 
getUpper("sasi")

/**More  para-num ,string */
function  signIn(name:string,email:string,isPaid:boolean){
    
}
// signIn(1,2,3)--use any , this problem occur
// signIn(1,"sasi@gmail.com",true)--show error in name
signIn("sasi","sasi@gmail.com",true)

///**arrow function --set default value other value not wriiten it show erro*/
var loginUser=(name:string,email:string,isPaid:boolean=false)=>{

}
// loginUser("h","h@gmail.com");
loginUser("h","h@gmail.com");

/***typechecking in function */
function addNum(num:number):number{
    return  num+2;
    // return "hello"-function not typed, this return also possible
}
addTwo(5)

//here 2 return for function ,if function is boolean 2-return show error,if fun is string 1-return show error

// function getValue(myVal:number):boolean{
//     if(myVal>5){
//         return true
//     }
//     return "200 Ok"
// }

/**defined fun type not return any it show error */
const getHello=(s:string):string=>{
  return ""
}


/**in map the fruit  automatically change the type based on input */
// const fruits=['apple','orange','bannana']
const fruits=[1,2,3]
fruits.map(fruit=>{
    return `herois ${fruit}`
})
//the fruit is specigfied so we cam't return num
// fruits.map((fruit):string=>{
//     return `herois ${fruit}`
// return 1
// })

//1.void fun no need  return(any fun without return is void)
//understanding purpose write void
function consoleError(errmsg:string):void{
    console.log(errmsg)
}
//2.never-- this is no return  value-throw error ,any function abruptly stop,never used
function handleError(errmsg:string):never{
    throw new Error(errmsg)
}





export {}