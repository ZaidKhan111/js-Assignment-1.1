let light1 = document.getElementById("light-1");
let light2 = document.getElementById("light-2");
let light3 = document.getElementById("light-3");

let btn1 = document.getElementById("btn-1");
let btn2 = document.getElementById("btn-2");
let btn3 = document.getElementById("btn-3");


function change1(){
 
    btn1.style.background="red";
    light1.style.background="red";
    btn3.style.background="rgb(13, 13, 58)";
    light3.style.background="rgb(68, 68, 68)";
}

function change2(){
    btn2.style.background="orange";
    light2.style.background="orange";
    btn1.style.background="rgb(13, 13, 58)";
    light1.style.background="rgb(68, 68, 68)";
}

function change3(){

    btn3.style.background="green";
    light3.style.background="green";
    btn2.style.background="rgb(13, 13, 58)";
    light2.style.background="rgb(68, 68, 68)";
}