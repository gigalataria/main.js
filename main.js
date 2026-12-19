console.log("hello, world")
console.log("Giga")

let name = "Sandro";
let age = 18;
let isStudent = true
let birthYear = 2000
let color = "RED"

console.log("my name is", name)
console.log (`my age is ${age}`)

console.log(`is ${name} a student? ${isStudent} `)
console.log(typeof name)
console.log(typeof age)
console.log(typeof isStudent)

console.log(typeof birthYear)
birthYear = 1990
birthYear = Boolean(birthYear);

console.log(typeof birthYear, birthYear)


let x = 10;
let y = "20";

y = Number(y)

let ჯამი 

ჯამი = x + y;

console.log(ჯამი)

function მიმატება(){
    console.log(3 + 5);

}


მიმატება();

function გამოკლება(){
    console.log( 10 - 3);
}

გამოკლება();


let btn = document.querySelector(".btn")
console.log(btn);
btn.addEventListener("click", function greeting(){
    console.log("Hello, button was clicked");
})

let div1 = document.querySelector(".div-1")
console.log(div1);
div1.addEventListener("click", function (){
    console.log(`Hello, I am ${color}`);
})


let header = document.querySelector("h1")
let minus = document.querySelector(".minus")
let plus = document.querySelector(".plus")
let count = 0;
let reset = document.querySelector(".reset")

plus.addEventListener("click", function(){
    count = count + 1;
    header.textContent = count;
})

minus.addEventListener("click", function() {
    count = count - 1;
    header.textContent = count;
});

reset.addEventListener("click", function(){
    count = count - count
      header.textContent = count;
})