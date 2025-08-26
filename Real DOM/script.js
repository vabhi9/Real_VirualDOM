const container = document.getElementById("real-dom-container");
const timeDisplay = document.getElementById("time-display");
const inputField = document.getElementById("input-field");

const list = Array.from({ length: 500 }, (_, i) => i);

function render(text) {
  const start = performance.now();
  container.innerHTML = "";

  list.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item updated" + (index === 0 ? "highlight" : "");
    div.textContent = index === 0 ? text : item;
    container.appendChild(div);

    // Animate with Motion One if available; otherwise fallback to Web Animations
    if (window.fmAnimate) {
      window.fmAnimate(
        div,
        { opacity: [0, 1], y: [-5, 0] },
        { duration: 0.3, delay: index * 0.005 }
      );
    } else if (div.animate) {
      div.animate(
        [
          { opacity: 0, transform: "translateY(-5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 300, delay: index * 5, easing: "ease" }
      );
    }
  });

  requestAnimationFrame(() => {
    const end = performance.now();
    timeDisplay.textContent = `Update Time: ${(end - start).toFixed(2)} ms`;
  });
}

// initial render
render("");

// re-render when user types
inputField.addEventListener("input", (e) => {
  render(e.target.value);
});

// console.log(container);
console.dir(container);
