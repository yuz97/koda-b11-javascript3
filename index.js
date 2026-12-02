// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let suhuTarget = 37;

let suhu = {
  fahrenheit: (9 / 5) * celcius + 32,
  kelvin: (9 / 5) * celcius + 32,
  reamur: (4 / 5) * celcius,
};

if (suhuTarget <= 0) {
  res = suhu.fahrenheit;
  console.log("fahrenheit", res);
} else if (suhuTarget >= 0 && suhuTarget < 40) {
  res = suhu.kelvin;
  console.log("kelivn", res);
} else if (suhuTarget >= 40) {
  res = suhu.reamur;
  console.log("reamur", res);
} else {
  res = "suhu tidak sesuai";
  console.log(res);
}
