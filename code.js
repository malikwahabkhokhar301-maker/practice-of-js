let container = document.createElement("div");
document.body.appendChild(container);

// Create first button
let button1 = document.createElement("button");
button1.innerText = "Click Me";
button1.onclick = function () {
alert("Hello!");
};
container.appendChild(button1);

// Create second button
let button2 = document.createElement("button");
button2.innerText = "Change Background";
button2.onclick = function () {
document.body.style.backgroundColor = "yellow";
};
container.appendChild(button2);

// Create third button
let button3 = document.createElement("button");
button3.innerText = "Add Text";
button3.onclick = function () {
let text = document.createElement("p");
text.innerText = "This text was added by JavaScript!";
document.body.appendChild(text);
};
container.appendChild(button3);

// Create fourth button
let button4 = document.createElement("button");
button4.innerText = "Show Date";
button4.onclick = function () {
alert(new Date());
};
container.appendChild(button4);

// Add some style
button1.style.margin = "10px";
button2.style.margin = "10px";
button3.style.margin = "10px";
button4.style.margin = "10px";

button1.style.padding = "10px";
button2.style.padding = "10px";
button3.style.padding = "10px";
button4.style.padding = "10px";
