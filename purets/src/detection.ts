function detectType(val:string|number){
    if(typeof val=="string")
    {
        return val.toLocaleLowerCase()
    }
    return val+4
}

function provideId(id:string|null){
    if(!id){
        console.log("provide id");
        return
    }
    id.toLocaleLowerCase()

}

function printAll(strs: string | string[] | null) {
  if (strs && typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  }
}

//in operator
interface User{
    name:string,
    email:string
}
interface Admin{
    name:string,
    email:string,
    isAdmin:boolean
}
function isAdminAcc(account:User|Admin){
    if("isAdmin" in account){
        return account.isAdmin
    }
}


///whether value present or not checked by instanceOf .
function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toUTCString());
               

  } else {
    console.log(x.toUpperCase());
               

  }
}

//user-defined types{not understand}

type Fish={
    swim:()=>void
}
type Bird={fly:()=>void};

function isFish(pet:Fish | Bird): pet is Fish{

   return (pet as Fish).swim !==undefined
}

function getFood(pet:Fish|Bird){
    if(isFish(pet)){
        pet
        return "fish food"
    }
    else{
        pet
        return "bird food"
    }
}

//discrimate union --kind handle the shapes
interface Circle{
    kind:"circle",
    radius:number
    
}

interface Square{
    kind:"square",
    side:number

}
interface Rectangle {
    kind:"rectangle",
    length:number,
    width:number
}

type Shape=Circle|Square |Rectangle


function getShape(shape:Shape){
    if(shape.kind==="circle"){
        return Math.PI *shape.radius **2
    }
    // return shape.side * shape.side
}

function getArea(shape:Shape){
    switch(shape.kind){
        case "circle":
            return Math.PI * shape.radius ** 2

        case "square":
            return shape.side * shape.side
            case "rectangle":
                return shape.length * shape.width
        default:
            const _defaultshape:never=shape
            return _defaultshape
    }
}