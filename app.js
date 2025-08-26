
var cookieCount = 0

var numberCount = 0

var multiplier = 1



function incrementCount() {
    cookieCount += 1 * multiplier
    numberCount += 1 * multiplier

    if (numberCount == 10) {
        document.querySelector(".cookieImg").src = "./images/10Cookie.png"
        document.getElementById("text").textContent = "AHA! now you see..."
    } else if (numberCount == 25) {
        document.querySelector(".cookieImg").src = "./images/25Cookie.webp"
    } else if (numberCount == 50) {
        document.querySelector(".cookieImg").src = "./images/50Cookie.png"
        multiplier = 2
    } else if (numberCount == 100) {
        document.querySelector(".cookieImg").src = "./images/100Cookie.webp"
    } else if (numberCount == 150) {
        document.querySelector(".cookieImg").src = "./images/150Cookie.png"
    } else if (numberCount == 200) {
        document.querySelector(".cookieImg").src = "./images/200Cookie.png"
        multiplier = 3
    } else if (numberCount == 275) {
        document.querySelector(".cookieImg").src = "./images/275Cookie.png"
        document.getElementById("text").textContent = "HOW ARE YOU NOT TIRED!!!"
    }

    const cookie = document.getElementById('cookie'); 
    cookie.classList.add('pop');
    setTimeout(() => { cookie.classList.remove('pop'); }, 200);

    document.getElementById("count").textContent = cookieCount
    document.getElementById("Multiplier").textContent = multiplier
}


function resetCount() {
    cookieCount = 0
    numberCount = 0
    multiplier = 1

    document.getElementById("count").textContent = cookieCount
    document.getElementById("Multiplier").textContent = multiplier
    document.getElementById("text").textContent = "why don't you spend some time clicking..."

    document.querySelector(".cookieImg").src = "./images/MCCOOKIE.webp"
}