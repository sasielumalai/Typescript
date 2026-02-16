// class User{
//      public email:string
//     private name:string //# - symbol is private in js
//      readonly city:string="tvm"
//     constructor(email:string,name:string){
//         this.email=email;
//         this.name=name
//     }
// }

// const sasi=new User("h2h@gmail.com","sasi")
// sasi.name  -- we cannot access private

/**without this */
class User{
    protected _courseCount=1 

    // private _courseCount=1 //cannot access directly use get and set method
  
     readonly city:string="tvm"
    constructor(
         public email:string,
          public name:string,
        //   private userId:string
        ){
    }
    private deletTok(){
        console.log("toke del")
    }
    //getter,add any value in public use get()
  get getAppEmail():string{
    return `app ${this.email}`

  }
  //get and set for private var
  get courseCount():number{
    return this._courseCount
  }
  //if u use set we cannot set methhod as void or any type, there is no return type
  set courseCount(courNum)
{
    if(courNum<=1){
        throw new Error("course count more than 1")
    }
    this._courseCount=courNum;
 
}  
}

const sasi=new User("h2h@gmail.com","sasi")
// sasi.delTok(); -- cannot access fun ,it is private

//inheritance
class SubUser extends User{
    isFamily:boolean=true
    changeCourseCount(){
        this._courseCount=4;//cannot access private,but we can access protected
    }
}

