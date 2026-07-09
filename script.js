// Typing Animation

const words=["Java Developer","Frontend Developer","Web Designer","Freelancer"];

let wordIndex=0;

let charIndex=0;

let currentWord="";

let isDeleting=false;

const typing=document.getElementById("typing");

function type(){

currentWord=words[wordIndex];

if(isDeleting){

typing.textContent=currentWord.substring(0,charIndex--);

}else{

typing.textContent=currentWord.substring(0,charIndex++);

}

if(!isDeleting && charIndex===currentWord.length){

isDeleting=true;

setTimeout(type,1200);

return;

}

if(isDeleting && charIndex===0){

isDeleting=false;

wordIndex++;

if(wordIndex===words.length){

wordIndex=0;

}

}

setTimeout(type,isDeleting?70:120);

}

type();