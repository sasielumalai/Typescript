"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//any-function
//num is any , it occur problem,that maybe num or string write type
/* num func*/
function addTwo(num) {
    // num.toUpperCase
    return num + 2;
}
addTwo(5);
// addTwo("5")
/*string fun */
function getUpper(val) {
    return val.toUpperCase();
}
// getUpper(5)  --if u use any , the  value maybee num but expect string val 
getUpper("sasi");
/**More  para-num ,string */
function signIn(name, email, isPaid) {
}
// signIn(1,2,3)--use any , this problem occur
// signIn(1,"sasi@gmail.com",true)--show error in name
signIn("sasi", "sasi@gmail.com", true);
///**arrow function --set default value other value not wriiten it show erro*/
var loginUser = function (name, email, isPaid) {
};
loginUser("h", "h@gmail.com");
