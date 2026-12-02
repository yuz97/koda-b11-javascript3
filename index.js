// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let celcius = 37;
let res;
let suhuTarget = 100;

let suhu = {
  fahrenheit: (9 / 5) * celcius + 32,
  kelvin: (9 / 5) * celcius + 32,
  reamur: (4 / 5) * celcius,
};

if (suhu["fahrenheit"] <= suhuTarget) {
  res = (9 / 5) * celcius + 32;
} else if (suhu["kelvin"] <= suhuTarget) {
  res = celcius + 273.15;
} else if (suhu["reamur"] <= suhuTarget) {
  res = (4 / 5) * celcius;
} else {
  res = "suhu tidak sesuai";
}

console.log(res);
