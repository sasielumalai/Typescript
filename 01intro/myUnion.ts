//dont no type of value use union 1.union in num

let score: number | string =33
score=57
score="56"

//custom type 2 role for  1 person --2.union in object
type User={
 name:string;
 id:number

}

type Admin={
 username:string;
 id:number

}

let veny:User |Admin={name:"sasi",id:75}//for user type

veny={username:"hc",id:68}//for admin type


// conform, verify type of  value then apply it func --3.union in func
function getDbId(id:number |string){
//   getDbId.toUpperCase() --show error because it may num or str so verify first
 if(typeof id==='string'){
    id.toLowerCase();
 }


}
getDbId(4)
getDbId("64")

//union in array

// const data:string[]|number[] =["1",2] --wrong , so wrap it
const data:(string|number)[] =["1",2] 

//eg
// let pi:3.14=3.14
// pi=3.455


//union in options
// let setAllot:"widow"|"middle"
// setAllot="widow"//right
// setAllot="yt"//wrong


