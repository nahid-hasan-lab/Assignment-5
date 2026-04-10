let navMoney = document.getElementById("navbar-money")

let cardMoney = document.querySelector(".card-money")

const cardInput = document.querySelector(".card-input")

const modalSection = document.getElementById("modal-section")

const donateBtn = document.getElementById("donation-btn")
const historyBtn = document.getElementById("history-btn")

const donateSection = document.getElementById("donait-section")

const historySection = document.getElementById("history-section")

document.querySelector(".card-btn").addEventListener("click", function () {
    const cardInputMoney = Number(cardInput.value)

    
    let cardTotalMOney = Number(cardMoney.innerText) + cardInputMoney
    
    let navTotal = navMoney.innerText - cardInputMoney
    
    if (cardInputMoney < 1) {
        return alert("Invalid Input")
    } else {
        cardMoney.innerText = cardTotalMOney
        navMoney.innerText = navTotal
        showModal()
        historyShow (cardInputMoney)
    }
})

function historyShow (cardInputMoney) {
    const div = document.createElement("div")
    div.innerHTML = `
    <div class=" shadow-sm p-3">
                <p><span>${cardInputMoney}</span>Taka is Donated for famine-2024 at Feni, Bangladesh</p>
                <p>${Date()}</p>
                
            </div>
    `

    historySection.appendChild(div)

}

function buttonEvent (id) {
    donateBtn.classList.remove("btn-primary")
    historyBtn.classList.remove("btn-primary")

    document.getElementById(id).classList.add("btn-primary")

    if(id === "history-btn") {
        donateSection.classList.add("hidden")
        historySection.classList.remove("hidden")
    } else {
         donateSection.classList.remove("hidden")
         historySection.classList.add("hidden")
    }
}

function showModal() {
    document.getElementById("cungress_modal").showModal()
}
