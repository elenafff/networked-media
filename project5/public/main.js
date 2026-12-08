// clicking envelope --> opened --> letter
const envelope = document.querySelector(".envelope");
const letter = document.querySelector(".letter");

if (envelope) {
  envelope.addEventListener("click", () => {
    envelope.querySelector("img").src = "/uploads/opened_envelope.PNG";
    letter.classList.add("open");
  });
}
// clicking items
const itemName = document.querySelector(".item-name");
const itemText = document.querySelector(".item-text");
const items = document.querySelectorAll(".item");

for (const item of items) {
  item.addEventListener("click", () => {
    itemName.textContent = item.dataset.name;
    itemText.textContent = item.dataset.text;
  });
}
// clicking wifi to show the password input box
const wifi = document.querySelector(".wifi");
const wifiForm = document.querySelector(".wifi-form");

if (wifi) {
  wifi.addEventListener("click", () => {
    wifiForm.classList.remove("hidden");
  });
}
