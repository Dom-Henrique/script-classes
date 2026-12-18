let tempAmb = Number(prompt("Temperatura ambiente em °C: "));
let clima;
if (tempAmb < 15) clima = "Fria";
else if (tempAmb <= 25) clima = "Amena"
else clima = "Quente"
alert(`${tempAmb} graus\nclima: ${clima}`);