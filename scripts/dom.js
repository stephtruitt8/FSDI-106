function sayHello () {
    console.log("Hello World");
    howAreYou();
}

function sayGoodbye() {
    console.log("Goodbye World");
}

function howAreYou(){
    console.log("how are you, World?")
    sayGoodbye();
}

window.onload = sayHello;
// execure the function when the page loads - 
// this mean that i wait until the html and the css are loaded before
// i execute the javascript