// console.log("Hello from first.js world!");
// console.log("Hello World i love you!");
// console.log("My name is Ajimullah Ansari!");
// myname = "Ajimullah Ansari";
// console.log("My name is " + myname);
// myage = 25;
// console.log("My age is " + myage +" years old");
// const student ={
//    fullname: "Ajimullah Ansari",
//    age: 25,
//    cgpqa: 7.5,
//    rollnumber: 101
// };
// console.log(student["fullname"]);
// console.log(student["age"]);
// console.log(student["cgpqa"]);
// student["age"]= student["age"] - 3;
// console.log(student["age"]);
// const product={
//    tittle: "Ball pen",
//    price: 220,
//    rating: 4.5,
//    offer: 10,
//    discount: 20
// };
// const profile={
//    userid:"ajimullah11",
//    myname: "Ajimullah Ansari",
//    myage: 25,
//    mycgpqa: 7.5,
//    myrollnumber: 101,
//    mypost: "Software Developer",
//    followers: 1000,
//    following: 100,

// };

// //Comment>>>>>>>>single line comment
// /* multi line comment
// multi line comment
// */
// //Arithmatic operators
// let a = 10;
// let b = 20;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b); 
// console.log(a%b);
// console.log(a**b);//exponentiation
// console.log(a++);//increment
// console.log(a--);
// console.log(++a);//pre increment
// console.log(--a);//pre decrement


// //assignment operators
// let x = 10;
// let y = 20;
// x += y;
// console.log(x);
// x -= y;
// console.log(x);
// x *= y;
// console.log(x);
// x /= y;
// console.log(x);
// x %= y;
// console.log(x);
// x **= y;
// console.log(x);


// alert("Hello World");
// let num = prompt("What is your name?");
// alert("Hello World");
// let num = prompt("Enter your number!");
// if(num%5===0){
//     console.log("Number is multi[le of 5");
// }
// else{
//     console.log("Number is not multiple of 5");
// }


// let score = prompt("Enter your score!");
// if(score>=80&&score<=100){
//     console.log("Your grade is A+");
// }
// else if(score>=70&&score<=89){
//     console.log("Your grade is A");
// }
// else if(score>=60&&score<=69){
//     console.log("Your grade is B");
// }   
// else if(score>=50&&score<=59){
//     console.log("Your grade is C");
// }   
// else if(score>=40&&score<=49){
//     console.log("Your grade is D");
// }
// else{
//     console.log("You are fail");}






// Loops


// for(let i=0;i<10;i++){
//    console.log("Ajimullah Ansari");
// }



// for(let count=0;count<12;count++){
//    console.log("Hello World");
// }

// practice question 1
// for(let num=0;num<100;num++){
//    if(num%2===0){
//        console.log("number is even" + num);
//    }
//     else{
//         console.log("number is odd");
//     }
// }


// practice question 2

// let gamenum = 25;
// let guessnum = prompt("Enter your guess number!");
// while (guessnum != gamenum){
//        guessnum = prompt("your guess is wrong! Enter your guess number again!");
// }
// console.log("Congratulation! You have guess the correct number");



// practice String
// let str = "Ajimullah Ansari";
// console.log(str.length);
// console.log(str.indexOf("Ansari"));
// console.log(str.lastIndexOf("Ansari"));
// console.log(str.slice(0,5));
// console.log(str.replace("Ajimullah","Ajim"));
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.charAt(5));
// console.log(str.charCodeAt(5));
// console.log(str.split(" "));

// practice qs1
// let username = "Ajimullah Ansari";  
// let generate = prompt("Enter your username!");
// console.log("@" + generate + username.length);



// ARRAY

// let array = ["Ajimullah Ansari",25,7.5,101];
// for(let i=0;i<array.length;i++){
//    console.log(array[i]);
// }
// console.log(array);
// let marks = [10,20,30,40,50];
// console.log(marks);


// practice qs1
// let marks = [85,97,44,37,76,60];
// let sum = marks[0]+marks[1]+marks[2]+marks[3]+marks[4]+marks[5];   
// let avg = sum/marks.length; 
// console.log("Average marks of class is " + avg);


// practice qs2

// let item = [250,645,300,900,50];
// for(let i=0;i<item.length;i++){
// console.log(item[i]);
// let offer = item[i]*10/100;
// let discount = item[i]-offer;
// console.log("Offer price is " + offer);
// console.log("Discount price is " + discount);
// console.log("Final price is " + item[i]);
// }

// let company = ["Bloomberg","Microsoft","Uber","Google","IBM","Nrtflix"];
// company.shift();
// console.log(company);
// company.splice(2,1,"Ola");
// console.log(company);
// company.push("Amazon");
// console.log(company);



// Function of Javascript
// function myFunction(){
//     console.log(" Hello World My Name is Ajimullah Ansari");
// }
// myFunction();


// function sum(x,y){
//     s = x+y;
//     return s;
// }
// let val = sum(3,4);
// console.log(val);
// function sub(x,y){
//     s = x-y;
//     return s;
// }
// let val1 = sub(10,5);
// console.log(val1);
// function mul(x,y){
//     s = x*y;
//     return s;
// }
// let val2 = mul(10,5);
// console.log(val2);
// function div(x,y){
//     s = x/y;
//     return s;
// }
// let val3 = div(10,5);
// console.log(val3);


// const arrowMul = (x,y) => {
//     return x*y;
// };



// Question Practice

// function countVowels(str){
//     let count = 0;
//     let vowels = ["a","e","i","o","u"];
//     for(let i=0;i<str.length;i++){
//         if(vowels.includes(str[i])){
//             count++;
//         }
//     }
//     return count;
    
// }


// function countVowels(str){
//     let count = 0;
//     for (const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//     return count;
// }


// const countVowels = (str) => {
//     let count = 0;
//     for (const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//     return count;
// }




