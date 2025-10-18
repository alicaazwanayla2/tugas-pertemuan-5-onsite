const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const error = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", (event) => {
    event.preventDefault();


const value = input.value.trim();

if (value === "") {
    error.textContent = "Field tidak boleh kosong";
    input.classList.add("invalid");
    input.classList.remove("valid");
    return;    
}

error.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

const item = document.createElement("li");
item.textContent = value;
list.appendChild(item);

input.value = "";
});