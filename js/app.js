////////////////////////////////////////////////////////////////////////////////
///--------------------------------1-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
// function getUserInof(name = "Ali" , age = 25){
//     let user = {
//
//     }
//     user.name = name
//     user.age = age
//     console.log("Foydalanuvchi ismi: " + name + " , " + "yoshi: " + age);
//  
// }
//  getUserInof("muhammadbilol" , 15)
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------2-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function addTax (addWithTax) {
//             let info = {
//             name: "Telefon" ,
//             price: 1000,
//         }
//      
//         info.addWithTax = addWithTax + 120
//         console.log(info);
//     
// }
//
// addTax(1000);
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------4-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function carInfo(model , year , color){
//     let car = {
//     }
//     car.model = model
//     car.year = year
//     car.color = color
//     console.log("Bu " + color + " rangli " + model + " , " + year + "-yil" );      
// }
//
// carInfo("BMW M5 CS" , 2024 , "oq")
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------5-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
// 
// function hasEmail(name , email) {
//     let user = {
//     }
//     user.name = name
//     user.email = email
//     if (user.name == "Ali"  && user.email === "ali@gmail.com"){
//         console.log(true);
//     }else{
//         console.log(false);
//      
//     }
// }
//
// hasEmail("Ali" , "ali@gmail.com")
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------6-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function getTotalSalary(employe , salary, employe1 , salary1 ,  employe2 , salary2  ) {
//     let workers = {
//
//     }
//     workers.employe = employe
//     workers.employe1 = employe1
//     workers.employe2= employe2
//     workers.salary = salary
//     workers.salary1 = salary1
//     workers.salary2 = salary2
//     workers.maxsalary = salary + salary1 + salary2
//  
//     console.log(workers.employe  + " " +  workers.salary);
//     console.log(workers.employe1 + " " +  workers.salary1);
//     console.log(workers.employe2 + " " +  workers.salary2);
//     console.log(workers.maxsalary);
//  
// }
//
// getTotalSalary("muhammadbilol" , 10000 , "abdullahon", 9000 , "Ali" , 1000);
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------6-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function calculateSpeed(model = "Cobalt" , distance = 150, time = 3 ) {
//     let car = {
//         model:  model ,
//         distance:  distance ,
//         time:  time ,
//     }
//
//     console.log(car.model);
//     console.log(car.distance + " km");
//     console.log(car.time + " soat");
//
//     car.speed = distance / time
//     console.log(car.speed + " tezlik");
// }
// calculateSpeed("BMW" , 260 , 4) 
////////////////////////////////////////////////////////////////////////////////
///--------------------------------7-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function calculateWortTime(name = "Ali" , start = 9  , end = 18){
//     let workTime = {
// 
//     }
//     workTime.name = name
//     workTime.start = start
//     workTime.end = end
// 
//     workTime.hoursWorked = end - start 
// 
//     console.log("Worker name: " + name);
//     console.log("Work start: " + start);
//     console.log("Work end: " + end);
//     console.log("Worked hours: " + workTime.hoursWorked);
// 
// }
// 
// calculateWortTime ("Ali" , 11 , 21 ) ;
// 
////////////////////////////////////////////////////////////////////////////////
///--------------------------------8-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function calculateVolume(side = 4) {
//     let cube = {
//         side: side
//     }
//     cube.volume = Math.pow(side, 3)
//     console.log(cube.side);
//     console.log(cube.volume);
// 
// }
//
// calculateVolume(7)
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------9-Masala----------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function isPasswordStrong( username="test" , password = "12345678") {
//     let user = {
//     }
//     user.username = username
//     user.password = password
//
//     if (user.password.length >= 8){
//         console.log("Muvaffaqiyatli parol "  + true);
//     }else{
//         console.log("Parol 8ta  dan katta bo'lishi kerak: "  + false);
//     }
//   
// }
// isPasswordStrong("muhammadbilol" , "7212");
//
////////////////////////////////////////////////////////////////////////////////
///--------------------------------10-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
// function calculateBirthYear(name = "Laylo" , age= 20 ) {
//     let birth ={
//
//     }
//     birth.name = name
//     birth.age = age
//     birth.birhtYear = 2025 - age
//
//     console.log( "User name: " + name) ;
//     console.log( "User age: " + age) ;
//     console.log( "User bithyear: " + birth.birhtYear) ;
// }
//
// calculateBirthYear("muhammadbilol"  , 15)
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------1-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function updateUser(name  , age ) {
//     const user = Object.freeze({
//         name:"Ulug'bek" , 
//         age:20
//     })
//     if (name === "Ulug'bek" && 20){
//        console.log("Object is frozeen");
//     }else{
//         console.log("Object is frozeen");
//     }
//   
// }
// updateUser("ADFDA" ,3 )
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------2-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function checkFrozeenStatus(model = "Malibu") {
//     const car = Object.freeze({
//     madel :model       
//     })
//
//     if (Object.isFrozen(car)){
//         console.log("Frozen");
//     }else{
//         console.log("Not Frozen");
//     }
//    
// }
// checkFrozeenStatus("Malibu");
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------3-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
// function addProperty() {
//     const person = {name:"Ali"}
//     Object.seal(person)
//     if(Object.isSealed(person)){
//         console.log("Cannot add new property");
//     }
// }
//
// addProperty('age' , 45);
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------4-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
// function isItSealed(obj) {
//     if (Object.isSealed(obj)) {
//         console.log("Sealed");
//     } else {
//         console.log("Not sealed");
//     }
// }
//
// const phone = Object.seal({ brand: "iPhone" });
// isItSealed(phone);
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------5-Masala---------------------------------///
////////////////////////////////////////////////////////////////////////////////
//
// function checkProperty (obj  , key ){
//     if (key in obj ){
//         console.log(true);        
//     }else{
//         console.log(false);
//     }
//
//     const book = {
//         Title: "JS Fundamentals",
//         authro: "Mirzo"
//     } 
// }
// checkProperty(book , "Title")
// checkProperty(book ,  "price")
//
////////////////////////////////////////////////////////////////////////////////
///---------------------------------Finished---------------------------------///
////////////////////////////////////////////////////////////////////////////////

