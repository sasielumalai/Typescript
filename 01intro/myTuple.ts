// const user:(string|number)[]=[]

//to specify position of type in array use tuple
//order matter in Api calls

//t in var
let Emp:[string,number]
Emp=["hx",23]

//t in array
let rgb:[number,string,boolean]=[34,"str",true]

//t in type keyword
type Tuser=[number,string]

const newUser:Tuser=[112,'henr']
newUser[1]="hc.com" //change value with index not type
// newUser.push(true) //not type declared , so error
