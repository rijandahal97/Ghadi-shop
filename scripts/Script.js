// script.js
const productbutton = document.querySelectorAll(".productitems button");
buttons.forEach(button =>{
    button.addEventListener("click",(e) =>{
        const productName =
        e.target.previousElementSibling.previousElementSibling.textContent;
        alert(`${productName} has been added to your cart!`);
    });
});

