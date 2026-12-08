# Chat log

## User

how can i display different sentence/words when clicking different buttons

## Claude

Give each button its own message, then use JavaScript to put that message into one shared text element when the button is clicked.

**index.html**
```html
<main>
  <nav class="choices">
    <button type="button" data-message="Good morning! ☀️">Morning</button>
    <button type="button" data-message="Enjoy your lunch break.">Noon</button>
    <button type="button" data-message="Sweet dreams 🌙">Night</button>
  </nav>

  <p id="output">Click a button…</p>
</main>

<script src="script.js"></script>
```

**script.js**
```js
const buttons = document.querySelectorAll(".choices button");
const output = document.querySelector("#output");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    output.textContent = button.dataset.message;
  });
});
```

**style.css**
```css
#output {
  font-size: 1.5rem;
  margin-top: 1rem;
}
```

**How it works**
- `data-message="..."` is a custom attribute that holds the text for each button. JavaScript reads it as `button.dataset.message`.
- `querySelectorAll` finds every button, and `forEach` adds a click listener to each one.
- When a button is clicked, `textContent` replaces whatever is in `#output` with that button's message.

**Another option: keep the messages in JavaScript.** This is easier when the messages are long or you want to change them later.

```html
<button type="button" data-key="morning">Morning</button>
<button type="button" data-key="night">Night</button>
<p id="output"></p>
```

```js
const messages = {
  morning: "Good morning! ☀️",
  night: "Sweet dreams 🌙",
};

document.querySelectorAll("button[data-key]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#output").textContent = messages[button.dataset.key];
  });
});
```

**Small additions you might want**
- **More than one line or a picture:** use `output.innerHTML = "<strong>Hi</strong> there"`. Only do this with text you wrote yourself.
- **Show which button is active:** inside the click handler, add `buttons.forEach(b => b.classList.remove("active")); button.classList.add("active");`. Then style `.active` in your CSS file.
- **A fade effect:** toggle a class such as `output.classList.add("show")` and put the transition in your CSS.

## User

export this chatlog as a chatlog2.md
