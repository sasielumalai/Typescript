
// //only give protocol for photo
// interface TakePhoto{
//     cameraMode:string
//     filter:string
//     burst:number

// }
// interface Story{
//     createStory():void

// }

// class Instagram implements TakePhoto{

// constructor(
//     public cameraMode:string,
//     public  filter:string,
//      public burst:number
// ){}

// }

// class Youtube implements TakePhoto,Story{
//     constructor(
//     public cameraMode:string,
//     public  filter:string,
//      public burst:number,
//      public short:string //write more but not less in parent interface
// ){}
//  createStory():void{
//     console.log("story created")
//  }

// }