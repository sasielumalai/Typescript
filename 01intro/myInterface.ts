
//1 interface
interface Emp{
    readonly dbId:number //we van change this value if it (-,readonly)
    email:string
    userId:number
    googleId?:string
    startTrail:()=>string
    // setTrail():string
    getCoupon(couname:string):number
}

const sasi:Emp={
    dbId:22,email:"h@hgmail.com",userId:67,startTrail:()=>{
        return "staring"
    },
    githubToken:"g12",
    getCoupon:(name:"tuve")=>{
        return 67
    }
}

sasi.email="sas@gmail.com";
// sasi.dbId=57;// we cannot assign val more then one time

//re-opening of  interface , add one prop to same interface is allowed in ts that called re-opening interfce
interface Emp{
    githubToken:string
}

//inheritance use extends we can acces both emp,md
interface Md extends Emp{
 role:"md"|"emp"|"intern"
}
const sas:Md={
    dbId:22,email:"h@hgmail.com",userId:67,startTrail:()=>{
        return "staring"
    },
    role:"md",
    githubToken:"g12",
    getCoupon:(name:"tuve")=>{
        return 67
    }
}