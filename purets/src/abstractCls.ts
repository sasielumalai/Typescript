 abstract class TakePhoto{
    constructor(
          public cameraMode:string,
     public filter:string
    ){

    }
    abstract getSEpia():void 
    getReelTime():number{
        //cal
        return 8
    }
}
class Instagram extends TakePhoto{
   constructor(
     public cameraMode:string,
     public filter:string,
     public burst:number

   ){
    super(cameraMode,filter) //used for reuired value
   }
     getSEpia():void 
    {
 console.log("sepia")
    }
}
 const hc=new Instagram("test","Test",3)//object created for extend cls 
 hc.getReelTime()
// const sasi=new TakePhoto("test","Test")//object creation  -cannot create obj for abst cls