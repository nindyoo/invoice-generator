const addItemBtn = document.getElementById("addItem");

addItemBtn.addEventListener("click", () => {

const row = document.createElement("tr");

row.innerHTML = `
<td>
<input type="text" class="item-name">
</td>

<td>
<input type="number" class="qty" value="1">
</td>

<td>
<input type="number" class="price" value="0">
</td>

<td>
<button onclick="removeRow(this)">
Delete
</button>
</td>
`;

document.getElementById("itemBody")
.appendChild(row);

attachEvents();
});

function removeRow(button){

button.parentElement.parentElement.remove();

calculateTotal();
}

function calculateTotal(){

let total = 0;

document.querySelectorAll("#itemBody tr")
.forEach(row=>{

const qty =
parseFloat(
row.querySelector(".qty").value
) || 0;

const price =
parseFloat(
row.querySelector(".price").value
) || 0;

total += qty * price;

});

document.getElementById("totalAmount")
.textContent = "$" + total.toFixed(2);
}

function attachEvents(){

document.querySelectorAll(".qty")
.forEach(input=>{
input.addEventListener("input",calculateTotal);
});

document.querySelectorAll(".price")
.forEach(input=>{
input.addEventListener("input",calculateTotal);
});

}

attachEvents();













async function generatePDF(){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

const client =
document.getElementById("clientName").value;

const invoice =
document.getElementById("invoiceNumber").value;

let y = 20;

doc.setFontSize(20);
doc.text("Invoice", 20, y);

y += 15;

doc.setFontSize(12);

doc.text(
`Invoice Number: ${invoice}`,
20,
y
);

y += 10;

doc.text(
`Client: ${client}`,
20,
y
);

y += 20;

doc.text("Items",20,y);

y += 10;

document.querySelectorAll("#itemBody tr")
.forEach(row=>{

const item =
row.querySelector(".item-name").value;

const qty =
row.querySelector(".qty").value;

const price =
row.querySelector(".price").value;

doc.text(
`${item} | Qty:${qty} | $${price}`,
20,
y
);

y += 10;

});

y += 10;

doc.text(
document.getElementById("totalAmount")
.textContent,
20,
y
);

doc.save("invoice.pdf");
}