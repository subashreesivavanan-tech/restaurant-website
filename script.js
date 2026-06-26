function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}
function searchFood(){

    let value =
    document.getElementById("search")
    .value.toLowerCase();

    let cards =
    document.querySelectorAll(".food-card");

    cards.forEach(card=>{

        let food =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        card.style.display =
        food.includes(value)
        ? "block"
        : "none";

    });

}
let current = 0;

let reviews =
document.querySelectorAll(".review");

setInterval(()=>{

reviews.forEach(r=>r.style.display="none");

reviews[current].style.display="block";

current++;

if(current===reviews.length)
current=0;

},3000);