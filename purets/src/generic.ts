const score:Array<number>=[]

const names:Array<string>=[]

function identityOne(val:boolean | number):boolean |number{
    return val

}

function identityTwo(val:any):any{
    return val
}
//generic in func

function identityThree<Type>(val:Type):Type{
    return val
}
identityThree("3")//string
identityThree(3)//num
identityThree(true)//boolean

function identityFour<T>(val:T):T{
    return val
}
interface Bootle{
    brand:string,
    type:number
}
// identityFour<Bootle>({}) //pass bootle in fourth fun

///*generic in array both in fun

// function getProducts<Type>(products:Type[]):Type{
//  //do some db operations
//  const myIndex=3
//     // return products[myIndex] err
// }
//*generic in arrow fun
// const getMoreSearch=<T>(products:T[]):T=>{
//     // const myInd=4
//     // return products[3]; err
// }

//interface , extends the type using generic 
interface Database{
    conn:string,
    un:string,
    pw:string
}

function anotherFunction<T,U extends Database>(val1:T,val2:U):object{
 return {
val1,
val2
 }
}
// anotherFunction(2,{})

interface Quiz{
    name:string,
    type:string,

}
interface Course{
    name:string,
    author:string,
    subject:string
}
class Scllable<T,>{
    public cart:T[]=[] // this is generic cls,after the we can add any object to this

     
    addToCart(product:T){
        this.cart.push(product)
    }
}