import { add, reduced } from "./dom.js";
export const demos = { sixpad, flight, aquamesh };
function sixpad(box) {
  const pad = add(box, "div", "", "pad"),
    readout = add(box, "output", "SixPad simulation • Press a key");
  for (let n = 1; n <= 6; n++) {
    const key = add(pad, "button", "F" + n);
    key.setAttribute("aria-pressed", "false");
    key.onclick = () => {
      for (const k of pad.children) k.setAttribute("aria-pressed", k === key);
      readout.textContent = `Simulated keypress: F${n}`;
    };
  }
}
function flight(box) {
  const horizon = add(add(box, "div", "", "gauge"), "div");
  const label = add(box, "label"),
    slider = add(label, "input"),
    readout = add(label, "output");
  Object.assign(slider, { type: "range", min: -90, max: 90, value: 18 });
  slider.setAttribute("aria-label", "Simulated roll in degrees");
  slider.oninput = () => {
    horizon.style.transform = `rotate(${-slider.value}deg)`;
    readout.textContent = `Simulated roll: ${slider.value}°`;
  };
  slider.oninput();
}
function aquamesh(box) {
  box.innerHTML = `<svg viewBox="0 0 340 100" role="img" aria-label="Two LoRa sensor nodes transmit to a Raspberry Pi gateway">
<path stroke="var(--cyan)" stroke-dasharray="4 4" d="M75 20h70l42 30h55m-167 30h70l42-30"/>
<g fill="var(--key)"><rect x="3" y="4" width="72" height="32" rx="5"/><rect x="3" y="64" width="72" height="32" rx="5"/><rect x="242" y="27" width="95" height="46" rx="5"/></g>
<g stroke="none" fill="currentColor" text-anchor="middle"><text x="39" y="24">Node A</text><text x="39" y="84">Node B</text><text x="289" y="54">Gateway</text><text x="191" y="28">LoRa</text></g>
<circle r="4" fill="var(--sun)" stroke="none" cx="75" cy="20"/></svg>`;
  const packet = box.querySelector("circle"),
    send = add(box, "button", "Simulate transmission", "key"),
    status = add(box, "output", "Select to send a sample packet");
  let b = false;
  send.onclick = () => {
    const y = b ? 80 : 20,
      name = b ? "B" : "A";
    b = !b;
    packet.setAttribute("cy", y);
    send.disabled = true;
    status.textContent = `Sending from node ${name}…`;
    const animation = packet.animate(
      [
        { transform: "translate(0,0)" },
        { transform: "translate(70px,0)", offset: 0.4 },
        { transform: `translate(112px,${50 - y}px)`, offset: 0.7 },
        { transform: `translate(167px,${50 - y}px)` },
      ],
      reduced.matches ? 0 : 950,
    );
    animation.onfinish = () => {
      status.textContent = `Simulation: node ${name} packet received`;
      send.disabled = false;
    };
  };
}
