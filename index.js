console.log("===== SEGITIGA =====");
let t = "";
for (let x = 5; x > 0; x--) {
  b = t;
  for (let y = 5; y > 5 - x; y--) {
    b += " ";
  }
  for (let z = 6; z > x; z--) {
    b += "* ";
  }
  console.log(b);
}

console.log("===== PERSEGI =====");
for (let x = 1; x <= 5; x++) {
  let b = "";
  for (let y = 1; y <= 5; y++) {
    if (x === 1 || x === 5 || y === 1 || y === 5) {
      b += "* ";
    } else {
      b += "  ";
    }
  }
  console.log(b);
}

console.log("===== CHECKBOX =====");
for (let x = 1; x <= 5; x++) {
  let b = "";
  for (let y = 1; y <= 5; y++) {
    if (x === 1 || x === 5 || y === 1 || y === 5 || x === y || y === 6 - x) {
      b += "* ";
    } else {
      b += "  ";
    }
  }
  console.log(b);
}

console.log("===== SEGITIGA TERBALIK =====");
for (let x = 5; x >= 1; x--) {
  console.log("* ".repeat(x));
}
