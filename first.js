// const red=document.getElementById('red');
// const orange=document.getElementById('orange');
// const blue=document.getElementById('blue');
// const purple=document.getElementById('purple');
// const green=document.getElementById('green');

// //get access to body
// const body=document.body;
// //  or document.querySelector('body')

// // add event listener
// red.addEventListener('click',()=>{
//     body.style.backgroundColor='red';
// })
// orange.addEventListener('click',()=>{
//     body.style.backgroundColor='orange';
// })
// blue.addEventListener('click',()=>{
//     body.style.backgroundColor='blue';
// })
// green.addEventListener('click',()=>{
//     body.style.backgroundColor='green';
// })
// purple.addEventListener('click',()=>{
//     body.style.backgroundColor='purple';
// })

// above code was tooo long. so we will try to do in short code

const buttons=document.querySelectorAll('button');
const body=document.body;

buttons.forEach((button)=>{
    button.addEventListener('click',()=>{
        body.style.backgroundColor=button.id;
    })
})