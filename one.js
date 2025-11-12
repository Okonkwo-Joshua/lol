let h3s = document.querySelectorAll("h3");
h3s.forEach((h) => {
    console.log(h.textContent);
});
let newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph added by JavaScript.";
document.body.appendChild(newParagraph);

const first = document.getElementById('first');
first.textContent = "Damian Priestess";
first.style.color = "blue";

const now = document.createElement('div');
now.textContent = "This is a new div added by JavaScript.";
now.style.margin = "10px"
first.appendChild(now);

let secondParagraph = document.createElement("p");
secondParagraph.textContent="This is a text.";
secondParagraph.style.backgroundColor = "red";
document.body.appendChild(secondParagraph);
  