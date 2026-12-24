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
const firstUpgradeCostSpan = document.querySelector(".level-upgrade-cost") //change level cost (number)
let firstUpgradeCost = 10;

upgrade.addEventListener("click", ()=>{
    if (count >= firstUpgradeCost){
        count = count - firstUpgradeCost;
        increment++
        countSpan.textContent = count;  

        FirstUpgradelvl++
        upgradelevel.textContent = FirstUpgradelvl

        power++
        powerClick.textContent = power

        firstUpgradeCost = firstUpgradeCost + 10
        firstUpgradeCostSpan.textContent = firstUpgradeCost;
    }
    else {
        alert("You haven't enough clicks")
    }
})

/* Second Upgrade */
const BetterUpgrade = document.querySelectorAll(".upgrade")[1] /*Choose second column*/
const UpgradeLevel2 = document.querySelector(".level-second-upgrade") /* level number */
let secondUpgradeCost = 100
const secondUpgradeCostSpan = document.querySelector(".level-betterupgrade-cost")


BetterUpgrade.addEventListener("click", ()=>{
    if (count >= secondUpgradeCost){
        count = count - secondUpgradeCost
        increment = increment + 5
        countSpan.textContent = count;

        SecondUpgradelvl++
        UpgradeLevel2.textContent = SecondUpgradelvl

        power = power + 5
        powerClick.textContent = power 

        secondUpgradeCost = secondUpgradeCost + 25
        secondUpgradeCostSpan.textContent = secondUpgradeCost;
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

/*Changes colors*/
const ButtonClick = document.querySelector(".click");
//Skins for the click
const colorSkins = [
    {
        button: document.querySelector(".pink-color"),
        colorClass: "background-pink",
        cost: 100,
        unlocked: false
    },
    {
        button: document.querySelector(".blue-color"),
        colorClass: "background-blue",
        cost: 100,
        unlocked: false
    },
    {
        button: document.querySelector(".rainbow-color"),
        colorClass: "background-rainbow",
        cost: 1000,
        unlocked: false
    }
]
//Change click color
const ResetColor = document.querySelector(".reset-color") //there isnt a "reset-color" class, but its just to change to basic class (red)
// const ColorClasses = ["background-pink", "background-blue", "background-rainbow"];

if (ResetColor) {
    ResetColor.addEventListener("click", () => {
        SetButtonColor("");
    });
}

function SetButtonColor(newColorClass) {
    const colorClasses = colorSkins.map((skin) => skin.colorClass);
    ButtonClick.classList.remove(...colorClasses);
    if (newColorClass) {
        ButtonClick.classList.add(newColorClass);
    }
}
//event to unlock and apply color
colorSkins.forEach((skin) => {
    skin.button.addEventListener("click", () => {
        if (skin.unlocked) {
            SetButtonColor(skin.colorClass);
            return;
        }

        if (count >= skin.cost) {
            count = count - skin.cost;
            countSpan.textContent = count;

            skin.unlocked = true;
            skin.button.classList.remove("unlock-looks-color");
            skin.button.classList.add("looks-color");

            const costColor = skin.button.querySelector(".cost-color");
            if (costColor) {
                costColor.remove();
            }

            SetButtonColor(skin.colorClass);
        }
        else{
            alert("You haven't enough clicks");
        }
    })

})

