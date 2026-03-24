"use strict";
let a1 = prompt("Player-1 name - ");
let a2 = prompt("Player-2 name - ");
document.querySelector("#n_0").textContent = "👤" + a1;
document.querySelector("#n_1").textContent = a2;
const dice = document.querySelector(".dice");
dice.classList.add("hidden");
const s0 = document.querySelector("#s_0");
const s1 = document.querySelector("#s_1");
const c0 = document.querySelector("#c_0");
const c1 = document.querySelector("#c_1");
let p = 0;
let cx = 0;
let cxf = 0;
let cy = 0;
let cyf = 0;
document.querySelector(".b_roll").addEventListener("click", function () {
  dice.classList.remove("hidden");
  let x = Math.trunc(Math.random() * 6 + 1);
  if (p == 0) {
    if (x == 1) {
      p = 1;
      cxf = cxf - cx;
      cx = 0;
      c0.textContent = cx;
      dice.src = "dice-1.png";
      document.querySelector("#n_1").textContent = "👤" + a2;
      document.querySelector("#n_0").textContent = a1;
      document.querySelector(".p_0").classList.remove("pa");
      document.querySelector(".p_1").classList.add("pa");
    } else if (x == 2) {
      dice.src = "dice-2.png";
    } else if (x == 3) {
      dice.src = "dice-3.png";
    } else if (x == 4) {
      dice.src = "dice-4.png";
    } else if (x == 5) {
      dice.src = "dice-5.png";
    } else {
      dice.src = "dice-6.png";
    }
    if (x != 1) {
      cx = cx + x;
      c0.textContent = cx;
      cxf = cxf + x;
    }
  } else {
    if (x == 1) {
      p = 0;
      cyf = cyf - cy;
      cy = 0;
      c1.textContent = cy;
      dice.src = "dice-1.png";
      document.querySelector("#n_0").textContent = "👤" + a1;
      document.querySelector("#n_1").textContent = a2;
      document.querySelector(".p_1").classList.remove("pa");
      document.querySelector(".p_0").classList.add("pa");
    } else if (x == 2) {
      dice.src = "dice-2.png";
    } else if (x == 3) {
      dice.src = "dice-3.png";
    } else if (x == 4) {
      dice.src = "dice-4.png";
    } else if (x == 5) {
      dice.src = "dice-5.png";
    } else {
      dice.src = "dice-6.png";
    }
    if (x != 1) {
      cy = cy + x;
      c1.textContent = cy;
      cyf = cyf + x;
    }
  }
});
document.querySelector(".b_hold").addEventListener("click", function () {
  if (p == 0) {
    document.querySelector("#n_1").textContent = "👤" + a2;
    document.querySelector("#n_0").textContent = a1;
    cx = 0;
    c0.textContent = 0;
    s0.textContent = cxf;
    if (cxf >= 100) {
      document.querySelector("#n_0").textContent = "🎉" + a1 + "🎉";
      document.querySelector("#n_1").textContent = a2;
      document.querySelector(".p_0").classList.add("p_w");
      document.querySelector(".b_hold").style.display = "none";
      document.querySelector(".b_roll").style.display = "none";
    }
    document.querySelector(".p_0").classList.remove("pa");
    document.querySelector(".p_1").classList.add("pa");
    p = 1;
  } else {
    document.querySelector("#n_0").textContent = "👤" + a1;
    document.querySelector("#n_1").textContent = a2;
    cy = 0;
    c1.textContent = 0;
    s1.textContent = cyf;
    if (cyf >= 100) {
      document.querySelector("#n_1").textContent = "🎉" + a2 + "🎉";
      document.querySelector("#n_0").textContent = a1;
      document.querySelector(".p_1").classList.add("p_w");
      document.querySelector(".b_hold").style.display = "none";
      document.querySelector(".b_roll").style.display = "none";
    }
    document.querySelector(".p_1").classList.remove("pa");
    document.querySelector(".p_0").classList.add("pa");
    p = 0;
  }
});
document.querySelector(".b_new").addEventListener("click", function () {
  cx = 0;
  cxf = 0;
  cy = 0;
  cyf = 0;
  s0.textContent = 0;
  s1.textContent = 0;
  c0.textContent = 0;
  c1.textContent = 0;
  p = 0;
  document.querySelector(".p_1").classList.remove("pa");
  document.querySelector(".p_0").classList.add("pa");
  document.querySelector(".p_0").classList.remove("p_w");
  document.querySelector(".p_1").classList.remove("p_w");
  document.querySelector(".b_hold").style.display = "block";
  document.querySelector(".b_roll").style.display = "block";
  document.querySelector("#n_0").textContent = "👤Player 1";
  document.querySelector("#n_1").textContent = "Player 2";
  a1 = prompt("Enter player 1 name - ");
  a2 = prompt("Enter player 2 name - ");
  document.querySelector("#n_0").textContent = "👤" + a1;
  document.querySelector("#n_1").textContent = a2;
});
const b = document.querySelector(".b_r");
const r = document.querySelector(".r");
b.addEventListener("click", function () {
  r.classList.remove("hidden");
});
r.addEventListener("click", function (e) {
  if (e.target == r) {
    r.classList.add("hidden");
  }
});
