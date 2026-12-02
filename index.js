// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let celcius = 37;

let suhu = {
  fahrenheit: (9 / 5) * celcius + 32,
  kelvin: (9 / 5) * celcius + 32,
  reamur: (4 / 5) * celcius,
};

if (celcius <= 0) {
  console.log("fahrenheit", suhu.fahrenheit);
} else if (celcius >= 0 && celcius < 40) {
  res = suhu.kelvin;
  console.log("kelivn", suhu.kelvin);
} else if (celcius >= 40) {
  res = suhu.reamur;
  console.log("reamur", suhu.reamur);
} else {
  res = "suhu tidak sesuai";
  console.log(res);
}
