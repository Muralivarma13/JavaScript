document.write("external js")
console.log("consosle")
const age = 23; //initialization
var name;//declaration
name = "Sri" 
let city  //declaration
city = "Bhimavaram" //assignment

// let city;/ var cannot be redeclared
city = "Vizag" //var can only be reassigned
console.log(city)

//var can be redeclared and reassigned

var name //redeclaration
name = "Dev" //reassignment
console.log(name)

document.write(age)
age = 24 
console.log(age) //error:reassignment is not allowed with const variable