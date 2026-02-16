

// const superHeros= [] //take it as any type of array so specify the array
/**string array */
const superHeros: string[]=[]
// const superHeros: string[]=["se","re"] here also pass value
superHeros.push("spider");


/** numberarray  */
// const heroPower:number[]=[]
const  heroPower: Array<number>=[]
heroPower.push(2)


/**type object array  */
type user={
    name:string,
    isActive:boolean
}
const allUser:user[]=[]
allUser.push({name:"sa",isActive:true});

/**multiply array in num type */
const MLModels:number[][]=[
    [255,565,67868],
    [],
    // show error dont accept string  [khljll]
]
