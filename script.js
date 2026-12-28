const canteenName = "RGUKT Canteen";
const gstRate = 5;
var foodItem = "Biryani";
let cartItems = 0;
let cart = [];
let discountRate = 0;

function exploreScope() {
let result = "Global Scope: " + canteenName;
function calculateBill() {
let total = 500;
result += "\nFunction Scope: " + total;
}
calculateBill();
if (true) {
let discount = 50;
const gst = 5;
result += "\nBlock Scope: " + discount + " GST: " + gst;
}
function displayCart() {
let total = 300;
function showTotal() {
result += "\nLexical Scope: " + total;
}
showTotal();
}
displayCart();
result += "\nvar: " + foodItem + " let: " + cartItems + " const: " + gstRate;
document.getElementById("scopeResult").innerText = result;
console.log(result);
}

function calculateTotal(price, quantity) {
return price * quantity;
}

const calculateGST = function(amount) {
return amount * 0.05;
};

const calculateDiscount = (amount) => amount * 0.10;

function testDeclaration() {
document.getElementById("functionResult").innerText = "Function Declaration: " + calculateTotal(100, 2);
}

function testExpression() {
document.getElementById("functionResult").innerText = "Function Expression GST: " + calculateGST(500);
}

function testArrow() {
document.getElementById("functionResult").innerText = "Arrow Function Discount: " + calculateDiscount(500);
}

function testAnonymous() {
(function() {
document.getElementById("functionResult").innerText = "Anonymous Function Executed";
})();
}

function testIIFE() {
(function() {
document.getElementById("functionResult").innerText = "IIFE Executed";
})();
}

function testParameters() {
function welcome(name) {
return "Welcome " + name;
}
document.getElementById("functionResult").innerText = welcome("Student");
}

function testNoParameters() {
function welcome() {
return "Welcome to RGUKT Canteen";
}
document.getElementById("functionResult").innerText = welcome();
}

function testReturn() {
let bill = calculateTotal(100, 3);
document.getElementById("functionResult").innerText = "Bill Amount: " + bill;
}

function testNoReturn() {
function showMessage() {
document.getElementById("functionResult").innerText = "Order placed successfully";
}
showMessage();
}

(function() {
console.log("Canteen Application Initialized");
})();

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
document.getElementById("mouseResult").innerText = "Mouse Click Event";
});

mouseBtn.addEventListener("dblclick", function() {
document.getElementById("mouseResult").innerText = "Double Click Event";
});

mouseBtn.addEventListener("mouseover", function() {
this.style.backgroundColor = "orange";
document.getElementById("mouseResult").innerText = "Mouse Over Event";
});

mouseBtn.addEventListener("mouseout", function() {
this.style.backgroundColor = "#286b50";
document.getElementById("mouseResult").innerText = "Mouse Out Event";
});

mouseBtn.addEventListener("mousedown", function() {
document.getElementById("mouseResult").innerText = "Mouse Down Event";
});

mouseBtn.addEventListener("mouseup", function() {
document.getElementById("mouseResult").innerText = "Mouse Up Event";
});

mouseBtn.addEventListener("mousemove", function() {
console.log("Mouse Move Event");
});

document.getElementById("eventInput").addEventListener("keydown", function(event) {
document.getElementById("keyboardResult").innerText = "Key Pressed: " + event.key;
});

document.getElementById("eventInput").addEventListener("keyup", function(event) {
console.log("Key Released: " + event.key);
});

document.getElementById("search").addEventListener("input", function() {
document.getElementById("inputResult").innerText = "You entered: " + this.value;
});

document.getElementById("customer").addEventListener("focus", function() {
this.style.backgroundColor = "#e9f5ee";
});

document.getElementById("customer").addEventListener("blur", function() {
this.style.backgroundColor = "white";
});

document.getElementById("foodChoice").addEventListener("change", function() {
document.getElementById("formResult").innerText = "Selected Food: " + this.value;
});

document.getElementById("orderForm").addEventListener("submit", function(event) {
event.preventDefault();
document.getElementById("formResult").innerText = "Form submitted successfully";
});

document.addEventListener("DOMContentLoaded", function() {
console.log("Page is ready");
});

window.addEventListener("load", function() {
console.log("Page loaded successfully");
});

window.addEventListener("resize", function() {
document.getElementById("windowResult").innerText = "Window Resized";
});

window.addEventListener("scroll", function() {
console.log("Page Scrolled");
});

function inlineEvent() {
document.getElementById("triggerResult").innerText = "Inline Event Executed";
}

document.getElementById("domBtn").onclick = function() {
document.getElementById("triggerResult").innerText = "DOM Event Property Executed";
};

function triggerMessage() {
document.getElementById("triggerResult").innerText = "Add Event Listener Executed";
}

document.getElementById("triggerBtn").addEventListener("click", triggerMessage);

document.getElementById("autoBtn").addEventListener("click", function() {
document.querySelector(".addBtn").click();
document.getElementById("triggerResult").innerText = "Automatically Added First Food Item";
});

document.getElementById("removeBtn").addEventListener("click", function() {
document.getElementById("triggerBtn").removeEventListener("click", triggerMessage);
document.getElementById("triggerResult").innerText = "Event Listener Removed";
});

document.getElementById("dispatchBtn").addEventListener("click", function() {
const event = new Event("itemAdded");
document.getElementById("cart").dispatchEvent(event);
document.getElementById("triggerResult").innerText = "Event Dispatched Successfully";
});

document.getElementById("customBtn").addEventListener("click", function() {
const orderEvent = new CustomEvent("orderPlaced", {
detail: {
orderId: 101,
status: "Success"
}
});
document.dispatchEvent(orderEvent);
});

document.getElementById("cart").addEventListener("itemAdded", function() {
console.log("Cart Updated");
});

document.addEventListener("orderPlaced", function(event) {
document.getElementById("triggerResult").innerText = "Custom Event: " + event.detail.status;
});

function showAlert() {
alert("Welcome to Campus Canteen");
}

function showConfirm() {
let result = confirm("Do you want to place the order?");
if (result) {
alert("Order Confirmed");
} else {
alert("Order Cancelled");
}
}

function showPrompt() {
let name = prompt("Enter your name:");
if (name !== null && name.trim() !== "") {
document.getElementById("popupResult").innerText = "Welcome " + name;
} else {
document.getElementById("popupResult").innerText = "No name entered";
}
}

document.getElementById("foodSearch").addEventListener("input", function() {
let value = this.value.toLowerCase();
document.querySelectorAll(".food-card").forEach(function(card) {
let name = card.querySelector("h3").innerText.toLowerCase();
card.style.display = name.includes(value) ? "block" : "none";
});
});

function addToCart(item, price) {
let existingItem = cart.find(function(food) {
return food.name === item;
});
if (existingItem) {
existingItem.quantity++;
} else {
cart.push({
name: item,
price: price,
quantity: 1
});
}
cartItems++;
displayCart();
document.getElementById("cart").dispatchEvent(new Event("itemAdded"));
}

document.querySelectorAll(".addBtn").forEach(function(button) {
button.addEventListener("click", function() {
addToCart(this.dataset.name, Number(this.dataset.price));
});
});

function displayCart() {
let cartHTML = "";
let total = 0;
cart.forEach(function(item, index) {
let subtotal = calculateTotal(item.price, item.quantity);
total += subtotal;
cartHTML += '<div class="cart-item">';
cartHTML += item.name + " - ₹" + item.price;
cartHTML += " x " + item.quantity + " = ₹" + subtotal;
cartHTML += ' <button onclick="changeQuantity(' + index + ',1)">+</button>';
cartHTML += ' <button onclick="changeQuantity(' + index + ',-1)">-</button>';
cartHTML += ' <button onclick="removeItem(' + index + ')">Remove</button>';
cartHTML += "</div>";
});
let gst = calculateGST(total);
let discount = calculateDiscount(total) * (discountRate / 0.10);
let finalTotal = total + gst - discount;
document.getElementById("cart").innerHTML = cartHTML;
document.getElementById("bill").innerText = "Total: ₹" + total + " | GST: ₹" + gst.toFixed(2) + " | Discount: ₹" + discount.toFixed(2) + " | Final Bill: ₹" + finalTotal.toFixed(2);
}

function changeQuantity(index, amount) {
cart[index].quantity += amount;
if (cart[index].quantity <= 0) {
cart.splice(index, 1);
}
displayCart();
}

function removeItem(index) {
cart.splice(index, 1);
displayCart();
}

document.getElementById("discountBtn").addEventListener("click", function() {
if (cart.length === 0) {
alert("Please add food items first");
return;
}
discountRate = 0.10;
displayCart();
});

document.getElementById("placeOrderBtn").addEventListener("click", function() {
if (cart.length === 0) {
alert("Please add food items to your cart");
return;
}
let confirmation = confirm("Do you want to place your order?");
if (confirmation) {
let customerName = prompt("Enter your name:");
if (customerName !== null && customerName.trim() !== "") {
alert("Order placed successfully! Thank you " + customerName);
document.getElementById("orderResult").innerText = "Order placed successfully for " + customerName;
document.dispatchEvent(new CustomEvent("orderPlaced", {
detail: {
orderId: 102,
status: "Success"
}
}));
cart = [];
cartItems = 0;
discountRate = 0;
displayCart();
} else {
alert("Please enter your name");
}
}
});
const typewriter = new Typewriter('#typewriter', {
    loop: true,
    delay: 75
});

typewriter
    .typeString('Welcome to RGUKT Canteen!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Order Your Favourite Food!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Food, Happy Campus!')
    .pauseFor(1500)
    .deleteAll()
    .start();
    particlesJS("particles-js", {
particles: {
number: {
value: 40
},
color: {
value: "#286b50"
},
shape: {
type: "circle"
},
opacity: {
value: 0.5
},
size: {
value: 4
},
line_linked: {
enable: true,
distance: 120,
color: "#286b50",
opacity: 0.3,
width: 1
},
move: {
enable: true,
speed: 2
}
},
interactivity: {
events: {
onhover: {
enable: true,
mode: "repulse"
},
onclick: {
enable: true,
mode: "push"
}
}
},
retina_detect: true
});
VanillaTilt.init(document.querySelectorAll(".food-card"), {
max: 15,
speed: 400,
glare: true,
"max-glare": 0.3
});