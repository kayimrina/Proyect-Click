let count = 0;
let increment = 1;
let FirstUpgradelvl = 0;
let SecondUpgradelvl = 0;
let power = 1;


/* The click. */
const click = document.querySelector(".click");
const countSpan = document.querySelector(".count");

click.addEventListener("click", () =>{
    count = count + increment
    countSpan.textContent = count;
});

/* First Upgrade */
const upgrade = document.querySelectorAll(".upgrade")[0]/*Choose first column*/
const upgradelevel = document.querySelector(".level-first-upgrade") /* level number */
const powerClick = document.querySelector(".power")

upgrade.addEventListener("click", ()=>{
    if (count >= 10){
        count = count - 10
        increment++
        countSpan.textContent = count;  

        FirstUpgradelvl++
        upgradelevel.textContent = FirstUpgradelvl

        power++
        powerClick.textContent = power
    }
    else {
        alert("You haven't enough clicks")
    }
})

/* Second Upgrade */
const BetterUpgrade = document.querySelectorAll(".upgrade")[1] /*Choose second column*/
const UpgradeLevel2 = document.querySelector(".level-second-upgrade") /* level number */

BetterUpgrade.addEventListener("click", ()=>{
    if (count >= 100){
        count = count - 100
        increment = increment + 5
        countSpan.textContent = count;

        SecondUpgradelvl++
        UpgradeLevel2.textContent = SecondUpgradelvl

        power = power + 5
        powerClick.textContent = power 



    }
    else {
        alert("You haven't enough clicks")
    }
})

/*Clicker style (change looks) */
const OpenLooks = document.querySelector(".first-nav .element-nav:nth-child(2)")
const ModalLooks = document.querySelector(".is-hidden")

OpenLooks.addEventListener("click", ()=>{
    ModalLooks.classList.remove("is-hidden") /*Go to .is-hidden on css, and remove that class */
})

const CloseModal = document.querySelector(".close-modal")

CloseModal.addEventListener("click", ()=>{
    ModalLooks.classList.add("is-hidden") 
})

