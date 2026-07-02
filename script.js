//var a = document.getElementById("creation")
// console.log(a.textContent = "Please Leave")

// var b = document.getElementsByTagName("determination");
// for (let i = 0; i < b.length; i++) {
// console.log(b[i].textContent)
// }


// var c = document.querySelector(".description");
// console.log(c.textContent)
// c.style.color = "red";
// // c.style.fontSize = "30px";

// var c = document.querySelectorAll(".description");
// c.forEach(function(item) {

//     console.log(item.textContent);
//     item.style.color = "blue";
// });


// var clickBtn = document.getElementById("btn");

// function Change() {
//     var c = document.querySelectorAll(".description");
//     c.forEach(function(item) {

//         console.log(item.textContent);
//         item.style.color = "blue";
//     });

// }

// var d = document.getElementById("hidden");
// console.log(d.textContent);

var e = document.querySelectorAll(".description");
e.forEach(function(item) {
    console.log(item.textContent);
    item.classList.add("active")
})

function remove() {
    var e = document.querySelectorAll(".description");
    e.forEach(function(item) {
        console.log(item.textContent);
        item.classList.remove("active")
    });
}

function toggle() {
    var e = document.querySelectorAll(".description");
    e.forEach(function(item) {
        console.log(item.textContent);
        item.classList.toggle("toggle")
    });
}