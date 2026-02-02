const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button")
for (let select of dropdowns) {
    for (let currencyCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currencyCode;
        newOption.value = currencyCode;
        if (select.name === "from" && currencyCode === "USD") {
            newOption.selected = 'selected';
        }
        else if (select.name === 'to' && currencyCode === 'INR') {
            newOption.selected = 'selected';
        }

        select.append(newOption);
    }
    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    })
}

const updateFlag = (element) => {
    let currencyCode = element.value
    let countryCode = countryList[currencyCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector('img');
    img.src = newSrc
}
const updateexchange = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    let from = fromCurr.value;
    let to = toCurr.value;
    const URL = `https://api.exchangerate-api.com/v4/latest/${from}`
    try {
        let response = await fetch(URL);
        let data = await response.json();
        let rate = data.rates[to];

        let finalAmount = amtVal * rate;
        msg.innerText = `${amtVal} ${from} = ${finalAmount} ${to} `
    } catch (error) {
        msg.innerText = "Error fetching exchange rate!";
        console.log(error);
    }

}
btn.addEventListener("click", async (e) => {
    e.preventDefault()
    updateexchange();
})
window.addEventListener("load", () => {
    updateexchange();
})

