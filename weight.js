const input = document.querySelector('input');
const label = document.querySelector('.label1');
input.addEventListener('input',e=>{
    const weightInKg = 0.454 * input.value ;
    label.textContent= weightInKg;

})