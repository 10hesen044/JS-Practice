// str = "Hello HAS";

// str = 435;

// console.log(str);

//alert(str);

//var str = 201;
//console.log(typeof str);
//let str = "hasan";

//let name = prompt("Adinzi daxil edin");
//let surname = prompt("Soyadinzi daxil edin");

//let fullName = name+" "+surname;
//console.log(fullName);

//let name = prompt("Masinin markasini daxil edin")
//let surname = prompt("Masinin qeydiyyat nisanini qeyd edin")

//let fullName = name+" "+surname
//console.log(fullName);

//let name = prompt('Adinizi daxil edin')
//let surname = prompt('Soyadinizi daxil edin')
//var check = confirm('Yasiniz 18 den yuxaridirmi?')

//let fullName = `${name} ${surname}`
//console.log(fullName);
//console.log(check);

// let num = "55"
// num = Number(num)
// console.log(num);

// let num = '45'

// str = 45
// //let check = num==str value-larin beraber olmasini yoxlayir
// let check = num===str tekce value-lari yox type-larinida yoxlayir
// console.log(check);

//let num = '50'
//let num = 30
//let str = 50
//let check = num===str
//let result = num+str
//console.log(check);
// console.log(result);
// console.log(typeof result)

// let num = 20
// let str = 12
// let check = num>str
// console.log(check);

// let n1 = Number(prompt('1-ci reqemi daxil edin'))  Prompt hemise string kimi verir bu sebebden number istfade eledim
// let n2 = Number(prompt('2-ci reqemi daxil edin'))
// let check = n1>n2
// console.log(`${n1}>${n2}=${check}`);

// console.log(check);


                                                             //Vugar//

//if else in daha qisa formada yaziliwi ternary operatoru ile yaziliwi

//console.log(10 > 2 ? "he" : "yox"); TERNARY ILE QISA YAZILIWI

// if (5 > 1){
//     console.log("he");
// }
// else{
//     console.log("yox")
// }

// const key = 20;

// switch (key) {
//     case 4:
//         console.log("no");
//         break;
//     case 20:
//         console.log("he");
//         break;
//     default:
//         console.log("sehv");
//         break;
// }

                                    //FUNCTION//
// Function Declaration
// function sayHesen() {
//   console.log("Hello, World!");
// }
// sayHesen();

// function sayHesen() {
//   return 5
// }
// console.log(sayHesen());

// function greaterThan(number) {
//     return number > 5;
// }
// console.log(greaterThan(10));

// saysmth function yaradib bu function bir deyer qebul edecek meselen bir soz, bu deyer hello ya beraberdise true yaxud goodbye disa false verecek TERNARY ILE.


// function saySomething(str) {
//     return str == "hello" ? true : str == "goodbye" ? false : 0
// }

// function saySomething(str) {
//     return str == "hello"
// }
// console.log(saySomething("hello")); 

// Function Expression
// const sayHesen = function() {
//     console.log("Hello, World!");
// }
// sayHesen();

// const sayHesen = function() {
//     return 5
// }
// console.log(sayHesen());

// Arrow Function
// const sayHesen = () => {
//     console.log("Hello, World!");
// }
// sayHesen();

// const sayHesen = () => 5
// console.log(sayHesen());

// const greaterThan = (number) => number > 5
// console.log(greaterThan(10));
                                                             //Vugar//

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// if(10<100)
//     console.log('yes')
// else
//     console.log('no')

    // str = "Salam"

    // for(i=0;i<str.length;i++){
    //     console.log(str[i]);
    // }

//     for(let i=0;i<10;i++){
//         console.log(i);
// }

    // for(let i=12;i<25;i++){
    //     console.log(i);
    // }

// let arr = [45,'salam',false]

// for(let i=0;i<arr.length;i++){
//     //console.log(i);
//     console.log(arr[i]);
// }

// for (const i of arr) {
//     console.log(i);
    
// }

// for (let i of arr) {
//     console.log(i);
    
// }

// let car = {
//     brand:"Lexus",
//     model:"LX470",
//     price:30000
// }
// // console.log(car);

// for (const key in car) {
//         console.log(key);
// }
/////////////////////////////////////////////////////////////
// let input;
// let inputCheck=true;
// do{
//     input = prompt("eded daxil edin");

//     if(isNaN(input)){
//         inputCheck = false;
//     }
// }
// // while(!inputCheck)
// while(inputCheck===false);

// console.log(`result: ${input}`);

// str = "44";
// str = "az";
// console.log(isNaN(str));
//console.log(typeof isNaN(str));

// function sum(){
//     let sum=0;
//     for(i=0;i<11;i++){
//         sum += i;
//     }
//     console.log(sum);
// }
// sum();

// let mySum = function(...numbers){
//     let sum = 0;
//     for(i=0;i<numbers.length;i++){
//         if(!isNaN(numbers[i])){
//         sum+=Number(numbers[i])
//         }
//     }
//     console.log(sum);
// }
// mySum(45,10,"30","YAZI",10);

// function sum(...numbers){   //Funksiya çağıranda neçə arqument gələcəyini bilmirsənsə, ... istifadə olunur.
//     let sum = 0;
//     for(i=0;i<numbers.length;i++){
//         if(!isNaN(numbers[i])){
//         sum+=Number(numbers[i])
//         }
//     }
//     console.log(sum);
// }
// sum(45,10,"30","YAZI",10);

///////////////////////////////////Arrow Function///////////////////////////////////

// const sum = (a, b) => {
//     return a + b;
// };
// console.log(sum(5,6));

// let myFunc = (num1,num2)=>num1+num2; 
// console.log(myFunc(10,15));

// function show(fullname,name,surname){

//     console.log(fullname(name,surname))

// }

// function makeFullName(name,surname){

//     return `${name} ${surname}`

// }

// show(makeFullName,"Hesen","Seyfullayev")

// function sumEven(numbers){
//     let sum = 0;
//     for(let i=0;i<numbers.length;i++){
//         let num = numbers[i]
//         if(!isNaN(num)){
//             num = Number(num)

//             if(num%2==0){
//                 sum+=num
//             }
//         }
//     }

//     return sum;
// }

// result = sumEven(["salam",34,10,-3,-8,80,"sag ol"])

// console.log(result)

///////////////////////////////////Callback Function///////////////////////////////////

// function SumEven(arr){   //cut ededlerin cemini tap
//     let sum = 0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2==0){
//             sum+=arr[i]
//         }
//     }
//     return sum;
// }

// function SumOdd(arr){   //tek ededlerin cemini tap
//     let sum = 0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2==1){
//             sum+=arr[i]
//         }
//     }
//     return sum;
// }

// let numbers = [45,13,10,45,34,14,5]

// console.log(SumEven(numbers));
// console.log(SumOdd(numbers));

// function Sum(arr,func){   //cut ededlerin tapilmasi
//     let sum = 0;
//     for(let i=0;i<arr.length;i++){
//         if(func(arr[i])){
//             sum+=arr[i]
//         }
//     }
//     return sum;
// }

// function CustomFilter(arr,func){
//     let newArr=[];
//     for(let i=0;i<arr.length;i++){
//         if(func(arr[i])){
//             newArr.push(arr[i])
//         }
//     }

//     return newArr;
// }

// function IsEven(num){
//     return num%2==0
// }

// let numbers = [45,13,10,45,34,14,5]

// function Sum(arr,func){   //tek ededlerin tapilmasi
//     let sum = 0;
//     for(let i=0;i<arr.length;i++){
//         if(func(arr[i])){
//             sum+=arr[i]
//         }
//     }
//     return sum;
// }

// function IsOdd(num){
//     return num%2==1
// }

// let numbers = [45,13,10,45,34,14,5]

// console.log(Sum(numbers,IsOdd));
// console.log(Sum(numbers,function(n){return n%3==0})); //3-e bolunenlerin cemini tap
// console.log(Sum(numbers,x=>x%5==0)); //5-e bolunenlerin cemini tap

/////////////////////////////////////////OBJECT////////////////////////////////////////

// let car1 = {
//     brand: "Mercedes",
//     model: "S500",
//     price: 55000
// }

// let car2 = {
//     brand: "Lexus",
//     model: "LX470",
//     price: 35000
// }

// car1.country="Germany"

// let cars = [car1,car2];

// console.log(cars[0].country);


// let group = {
//     limit:4,
//     name:"P201",
//     students:[],
//     add:function(std){
//         // if(this.students.length<this.limit){
//         //     //this.students.push = std
//         //     this.students[this.students.length] = std
//         // }
//         // else{
//         //     //alert(`Groupda artiq ${this.limit} nefer telebe var!`)
//         //     let result = confirm(`Groupda artiq ${this.limit} nefer telebe var! Limiti artiraqmi?`)
//         //     if(result){
//         //         this.limit++;
//         //         this.students[this.students.length] = std

//         //     }
//         // }

//     },
//     getInfo:function(){
//         return `Name: ${this.name} - Students count: ${this.students.length}` //this burda obyektin ozunu bildirir ve yazilmalidi
//     }
// }

// group.name = "P101"

// group.add({name:"Hikmet",surname:"Haciyev"})
// group.add({name:"Nergiz",surname:"Abbasova"})
// group.add({name:"Lale",surname:"Quliyeva"}) 
// group.add({name:"Azer",surname:"Bayramli"}) 
// group.add({name:"Huseyn",surname:"Alizade"}) 



// for (const std of group.students) {
//     console.log(std.name);
    
// }

// console.log(group.getInfo())

// console.log(group["name"])
// console.log(group["limit"])

// for (const key in group) {
//     console.log(`key: ${key} - value: ${group[key]}`)
// }

//////////////////////////////////////////////////////CLASS////////////////////////////////////////////////////////

// class Human{
//     constructor(name,surname,age){
//         this.Name = name,
//         this.Surname = surname,
//         this.Age = age,
//         this.getInfo = function(){
//             return `FullName: ${this.Name} ${this.Surname} Age: ${this.Age}`
//         }
//     }
// }

// let human1 = new Human("Hesen","Seyfullayev",23);
// let human2 = new Human("Veys","Mahmudov",41);

// class Student extends Human{
//     constructor(name,surname,age,groupNo){
//         super(name,surname,age);
//         this.GroupNo = groupNo
//     }
// }

// console.log(human1);
// console.log(human2);

// let std1 = new Student("Nergiz","Abbasova",55,"P555");
// let std2 = new Student("Nermin","Quliyeva",35,"P505");

// std1.Gender=true;
// std2.Gender=true;
// delete std1["Name"]
// delete std1["Surname"]
// console.log(std1);
// console.log(std2);

// console.log(std1.getInfo());
// console.log(std1.Name + " " + std1.GroupNo);

// console.log(typeof human1);
// console.log(human1);
// console.log(human2.getInfo());

//////////////////////////////////////////////////////ARRAY METHODS WITH VUGAR////////////////////////////////////////////////////////

// join() = array -> string
// split() = string -> array
// [string, char, int, float]

// class Human {
//   constructor(height, bloodGroup, weight) {
//     this.height = height;
//     this.bloodGroup = bloodGroup;
//     this.weight = weight;
//   }
// }

// class Student extends Human {
//   constructor(name, surname, age, groupNo) {
//     super(name, surname, age);
//     this.GroupNo = groupNo;
//   }
// }

// let std1 = new Student("Nergiz", "Abbasova", 55, "P555");
// let std2 = new Student("Nermin", "Quliyeva", 35, "P505");

// std1.height = 170;

// const hmn1 = new Human();
// console.log(hmn1.name);

// const formData = ["Hesen", "Seyfullayev", 23, "P201"];
// const wrongData = "Vodafone"

// if (!Array.isArray(formData)) {
//     console.log("Hello");
// }


// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// delete fruits[2];
// delete fruits[1];

// console.log(fruits);


// const myGirls = ["Cecilie", "Lone"];
// const myBoys = ["Emil", "Tobias", "Linus"];
// const test = myGirls + myBoys

// console.log(myBoys[0].concat(myBoys[0]));

// const myArr = [[1,["aze",8]],[3,4],[5,6]]

// console.log(myArr.flat());

//////////////////////////////////////////////////////ARRAY METHODS WITH VUGAR////////////////////////////////////////////////////////

//////////////////////////////////////////////////////ARRAY METHODS WITH ELCHIN////////////////////////////////////////////////////////

// numbers = [45,10,43,10,55,550,10];

// console.log(numbers.indexOf(10)); //elementin index'ini tapir
// console.log(numbers.indexOf(10,2)); //burdaki ikinci reqe necenci index'den baslasin axtarmaqa onu gosterir
// console.log(numbers.lastIndexOf(10)); //enyi element ama sonuncusunun index'ini tapib cixarir

// console.log(numbers.join("-"));

// let fruits = ["Banana", "Orange", "Apple", "Mango"];

// fruits.splice(2,0,"Alma") //hansi indeksten bawkayib, nece denesini yigiwdirib, ne elave edeceyimizi yazdm
// //fruits.push("Qarpiz")
// fruits.unshift("Qarpiz")

// console.log(fruits.toString());
// console.log(fruits.pop());
// console.log(fruits.shift());

// let newFruits = fruits.slice(1);

// console.log(newFruits.sort());
// console.log(newFruits.reverse());

// numbers.forEach(x=>console.log(x/2))

// let newNumbers = numbers.map(x=>x*2)

// newNumbers.forEach(x=>console.log(x))

// class Student{
//     constructor(name,surname,age,groupNo){
//         this.Name = name,
//         this.Surname = surname,
//         this.Age = age,
//         this.GroupNo = groupNo
//     }
// }

// let students = [
//     new Student("Nara","Abbasova",55,"P555"),
//     new Student("Azer","Agalarli",23,"P344"),
//     new Student("Raul","Babayev",36,"P159")
// ]

// students.forEach(x=>console.log(x.Name))

// let studentNames = students.map(x=>x.Name+" "+x.Surname);

// console.log(studentNames.toString())

// console.log(newNumbers.toString())

// //newNumbers = numbers.filter(x=>x%2==0)
// newNumbers = CustomFilter(numbers,x=>x%2==0);

// let result = numbers.reduce(myFunction)

// function myFunction(total, value){
//     return total + value;
// }

// console.log(result)

// console.log(numbers.some(x=>x%2==0)) //minimum bir element bu werti odene geriye true qaytarir

// console.log(numbers.every(x=>x%2==0)) //hamisi ikiye bolunmediyi ucun netice false verir

// console.log(numbers.find(x=>x==550)) //axtardiginiz elementin olub olmadigini yoxlayir olmazsa undefined verir

// console.log(numbers.findIndex(x=>x==550)) //yazilan element olmasa -1 verir netice


////////////////////////////////////////////////////////////////JS DOM////////////////////////////////////////////////////////////////////////

//console.log(document);

// let title = document.getElementById("title")

// let elements = document.getElementsByClassName("text")

// //title.innerText = "P201"

// //title.innerText = ""

// //onsole.log(title)

// console.log(elements);

// let user = { name: "Ali", age: 20};

// console.log(user.name);
// console.log(user.age);

// console.log(user);


//////////////////////////////////////FUNCTION DECLARATION///////////////////////////////////////////////////

// function salam(){
//     console.log("Salammm");
    
// }
// salam()  //Function Declaration — funksiyanı əvvəlcədən elan edirsən, sonra istədiyin yerdə çağırırsan.

//////////////////////////////////////FUNCTION EXPRESSION///////////////////////////////////////////////////

// const salam = function(){
//     console.log("SAGHOOOL")
// }
// salam()  //Function Expression — funksiya dəyişənə bərabər edilir.
//Funksiya yalnız yaradıldıqdan sonra işləyir (hoisting yoxdur).
//Yəni: əvvəl dəyişən + funksiya, sonra çağırış.

//////////////////////////////////////FUNCTION ARROW///////////////////////////////////////////////////////

// const salam = () =>{
//     console.log("Pokaaa");
    
// }
// salam()   //Arrow Function — funksiyanı daha qısa yazmaq üçün istifadə olunur, => işarəsi ilə.
          //function sözü yoxdur //Function Expression kimidir (dəyişənə yazılır) //Hoisting yoxdur (əvvəl çağırıla bilməz)

//////////////////////////////////////FUNCTION ANONYM///////////////////////////////////////////////////////

// Anonymous function bir dəyişkənə təyin olunur
// let salam = function(name) {
//     console.log("Salam, " + name + "!");
// };

// salam("Həsən"); // Çıxış: Salam, Həsən! // Anonymous function adından da göründüyü kimi ad yoxdur.

//////////////////////////////////////FUNCTION CALLBACK///////////////////////////////////////////////////////

// function salamVer(name){
//     console.log("Salam," + name + "!");
// }

// function isCallback(callback){
//     let ad = "Hesen";
//     callback(ad);
// }
// isCallback(salamVer);

// salamVer funksiyası parametr qəbul edir: name.
//Burada name funksiyanın içində istifadə olunan yer tutucudur.
//isCallback funksiyasının içində biz yaradırıq:
//let ad = "Hesen";
//Yəni ad dəyişəni "Hesen" dəyərinə malikdir.
// //Sonra callback(ad); deyirik.
// Burada callback = salamVer funksiyası (çünki isCallback(salamVer) yazmışıq).
// callback(ad) → salamVer(ad) deməkdir.
// ad dəyişəninin dəyəri "Hesen" olduğu üçün, salamVer("Hesen") çağırılır.
// İndi salamVer işləyir və name parametrinə "Hesen" gəlir.
// Konsolda çıxış:
// Salam,Hesen!

//////////////////////////////////////WHAT IS (function () {})()///////////////////////////////////////////////////////

// (function () {
//   console.log("Dərhal işə düşdü");
// })();
//Dərhal işləyir ve anonym function-dir

//////////////////////////////////////WHAT IS SCOPE///////////////////////////////////////////////////////////////////

// Scope növləri:
// 1:Global
// 2:Function
// 3:Block(let, const)

// 1: Funksiya xaricində yaradılan dəyişənlər bütün koddan görünür. Hər yerdən istifadə etmək olar.

// let ad = "Həsən"; // global

// function salam() {
//     console.log(ad); // Hər yerdən görünür, çıxış: Həsən
// }

// salam();
// console.log(ad); // çıxış: Həsən

// 2: Funksiya içində yaradılan dəyişənlər yalnız o funksiyanın içində görünür. Funksiya xaricində istifadə edə bilməzsən.

// function test() {
//     let mesaj = "Salam!";
//     console.log(mesaj); // çıxış: Salam!
// }

// test();
// console.log(mesaj); // Error! mesaj yalnız funksiya içindədir

// 3: { ... } blokları içində yaradılan dəyişənlər (let və const) yalnız o blokda görünür. var isə block scope-da deyil, function scope-da işləyir.

// if (true) {
//     let x = 10;
//     const y = 20;
//     var z = 30;
//     console.log(x, y, z); // çıxış: 10 20 30
// }

// console.log(x); // Error! x block içindədir
// console.log(y); // Error! y block içindədir
// console.log(z); // çıxış: 30, var block scope-da deyil

//////////////////////////////////////FUNCTION ADVANCED////////////////////////////////////////////////////////////////
// 1:This
// 2:Call
// 3:Apply
// 4:Bind

//1:This this → function-un kimə aid işlədiyini göstərir
// const user = {
//   name: "Ali",
//   sayHi() {
//     console.log(this.name);
//         console.log(user.name);
//   }
// };
// user.sayHi()

//2:Call 
// function salam(s) {
//     console.log(s + ", " + this.name);
// }

// let user = { name: "Həsən" };

// salam.call(user, "Salam"); // Çıxış: Salam, Həsən

//3:Apply
// function salam(s1, s2) {
//     console.log(s1 + " " + s2 + ", " + this.name);
// }

// let user = { name: "Həsən" };

// // apply istifadə olunur
// salam.apply(user, ["Salam", "Necəsən"]); 
// // Çıxış: Salam Necəsən, Həsən

//4:Bind
//bind() funksiyanı yeni bir funksiya kimi qaytarır və this-i əl ilə bağlayır.
// function salam(s) {
//     console.log(s + ", " + this.name);
// }

// let user = { name: "Həsən" };

// // bind istifadə olunur
// let salamUser = salam.bind(user);

// salamUser("Salam"); // Çıxış: Salam, Həsən

////////////////////////////////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////PROMISE//////////////////////////////////////////////////////////////

//JavaScript-də Promise asinxron əməliyyatları idarə etmək üçün istifadə olunan bir obyekt tipidir. Sadəcə desək, Promise “gələcəkdə bir dəyər alacağam, amma indi yoxdur” deyir.
//Əsas məqamlar:
//Statusları var:
// Pending – hələ nəticə yoxdur, əməliyyat davam edir.
// Fulfilled – əməliyyat uğurla tamamlandı, nəticə var.
// Rejected – əməliyyat uğursuz oldu, xəta var.

// let myPromise = new Promise((resolve, reject) => {
//     // Asinxron əməliyyat (məsələn, API çağırışı)
//     let success = true;

//     if(success) {
//         resolve("Uğurla tamamlandı!");
//     } else {
//         reject("Xəta baş verdi!");
//     }
// });

// myPromise
//     .then(result => console.log(result))  // Fulfilled olduqda
//     .catch(error => console.log(error));  // Rejected olduqda

////////////////////////////////////////////////SetTimeOut//////////////////////////////////////////////////////////////

//setTimeout — kodu müəyyən vaxtdan sonra işlədən asinxron funksiyadır.

// console.log("1");

// setTimeout(() => {
//   console.log("2 (2 saniyə sonra)");
// }, 2000);

// console.log("3");

///////////////////////////////////////////////VUGAR////////////////////////////////////////////////////////////////////

// const saySomething = (text) => {
//   console.log(text);
// };

// saySomething("Hesen");

// const sum = (var1, var2) => {
//   return var1 + var2;
// };

// const isEven = (callback) => {
//   if (callback % 2 === 0) {
//     return true;
//   } else {
//     return false;
//   }
// };

// console.log(isEven(sum(4, 5)));

// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     return count;
//   }

//   return inner;
// }

// const counter = outer();
// console.log(counter());
// console.log(counter());
// console.log(counter());

// function decloration() {
//   console.log(this);
// }

// const arrow = () => {
//   console.log(this);
// };

// const obj = {
//     x: 5,
//   methodDecloration: decloration,
//   methodArrow: arrow,
// };

// obj.methodDecloration();
// obj.methodArrow();

// const promise = new Promise((resolve, reject) => {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => {
//       if (!response.ok) {
//         reject("Request failed");
//       }
//       return response.json();
//     })
//     .then((data) => {
//       resolve(data);
//     })
//     .catch(() => {
//       reject("Network error");
//     });
// });

// promise
//   .then((data) => {
//     console.log("Success:", data);
//   })
//   .catch((error) => {
//     console.log("Error:", error);
//   });


// async function fetchData() {
//   try {
//     const req = await fetch("https://jsonplaceholder.typicode.com/users");
//     if (!req.ok) {
//       throw new Error("Request failed");
//     }
//     const data = await req.json();
//     console.log("Success: ", data);
//   } catch (error) {
//     console.log("Error Try/Catch:", error.message);
//   }
// }

// fetchData()

///////////////////////////////////////////////VUGAR////////////////////////////////////////////////////////////////////
