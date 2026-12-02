// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let celcius = 37;
let res = 0;
let suhu = {
  fahrenheit: (9 / 5) * celcius + 32,
  kelvin: (9 / 5) * celcius + 32,
  reamur: (4 / 5) * celcius,
};

if (celcius <= celcius) {
  res = suhu.fahrenheit;
} else if (celcius >= 0 && celcius < 40) {
  res = suhu.kelvin;
} else if (celcius >= 40) {
  res = suhu.reamur;
} else {
  console.log("suhu tidak sesuai");
}

console.log(res);
