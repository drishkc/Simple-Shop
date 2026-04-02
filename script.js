const addToBtn = document.querySelectorAll(".btnMain");
let subtotal = 0;

addToBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".items");
        const priceElement = card.querySelector(".pricing");
        const nameElement = card.querySelector("#name");
        const price = parseFloat(priceElement.textContent.replace(/[^0-9.-]+/g,"")); 
        const name = nameElement.textContent;

        subtotal += price;

        const tableBody = document.getElementById("tableBody")
        const tableRow = document.createElement("tr")
        const productName = document.createElement("td")
        const productPrice = document.createElement("td")

        productName.textContent = name
        productPrice.textContent = price.toFixed(2) 

        tableRow.appendChild(productName)
        tableRow.appendChild(productPrice)

        tableBody.appendChild(tableRow)

        const subtotalElement = document.getElementById("subtotal"); 
        subtotalElement.textContent = subtotal.toFixed(2);
    });
});
 


const checkOut = document.querySelector(".checkoutBtn")
checkOut.addEventListener('click', () => {
    const checkbox = document.getElementById("checkbox")
    if(!checkbox.checked){
        checkOut.classList.toggle("disabled")
        setTimeout(() => {
            checkOut.classList.toggle("disabled")
        }, 3000) 
    } else {
        const tableBody = document.getElementById("tableBody")
        const subtotalElement = document.getElementById("subtotal"); 

        tableBody.innerHTML = ""
        subtotal = 0
        subtotalElement.textContent = subtotal.toFixed(2)
    }

    checkbox.checked = false

})
