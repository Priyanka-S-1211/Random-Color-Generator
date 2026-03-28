let btn = document.querySelector("#cc");
let bb1 = document.querySelector("#b1");
let bb2 = document.querySelector("#b2");
let bb3 = document.querySelector("#b3");
let bb4 = document.querySelector("#b4");
let bb5 = document.querySelector("#b5");
let bb6 = document.querySelector("#b6");
let bb7 = document.querySelector("#b7");
let bb8 = document.querySelector("#b8");
let bb9 = document.querySelector("#b9");

function color1(){
    return '#' + Math.floor(Math.random() *1000);
}function color2(){
    return '#' + Math.floor(Math.random() *1000);
}function color3(){
    return '#' + Math.floor(Math.random() *1000);
}function color4(){
    return '#' + Math.floor(Math.random() *1000);
}
function color5(){
    return '#' + Math.floor(Math.random() *1000);
}
function color6(){
    return '#' + Math.floor(Math.random() *1000);
}function color7(){
    return '#' + Math.floor(Math.random() *1000);
}function color8(){
    return '#' + Math.floor(Math.random() *1000);
}
function color9(){
    return '#' + Math.floor(Math.random() *1000);
}

btn.addEventListener('click',()=>{
        let a = color1();
        bb1.style.backgroundColor = a;
        bb1.innerHTML = a;
        let b = color2();
        bb2.style.backgroundColor = b;
        bb2.innerHTML = b;
        let c = color3();
        bb3.style.backgroundColor = c;
        bb3.innerHTML = c;
        let d = color4();
        bb4.style.backgroundColor = d;
        bb4.innerHTML = d;
        let e = color5();
        bb5.style.backgroundColor = e;
        bb5.innerHTML = e;
        let f = color6();
        bb6.style.backgroundColor = f;
        bb6.innerHTML = f;
        let g = color7();
        bb7.style.backgroundColor = g;
        bb7.innerHTML = g;
        let h = color8();
        bb8.style.backgroundColor = h;
        bb8.innerHTML = h;
        let i = color9();
        bb9.style.backgroundColor = i;
        bb9.innerHTML = i;
})