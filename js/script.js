"use strict";

const fruitListContent = document.querySelector(".fruitList");

let content = "";

const fruits = ["Apple", "Orange", "Pear", "Banana"];

fruits.forEach(function(fruit) {content += `<li>${fruit}</li>`;
});

fruitListContent.innerHTML = content;