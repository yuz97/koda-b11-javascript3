// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

// let celcius = 37;
// let res = 0;
// let suhu = {
//   fahrenheit: (9 / 5) * celcius + 32,
//   kelvin: celcius + 273.15,
//   reamur: (4 / 5) * celcius,
// };

// if (celcius <= 0) {
//   res = suhu.fahrenheit;
// } else if (celcius >= 0 && celcius < 40) {
//   res = suhu.kelvin;
// } else if (celcius >= 40) {
//   res = suhu.reamur;
// } else {
//   console.log("suhu tidak sesuai");
// }

// console.log(res);

//switch case

let res = 0;
let celcius = 50;
let suhu = {
  fahrenheit: (9 / 5) * celcius + 32,
  kelvin: celcius + 273.15,
  reamur: (4 / 5) * celcius,
};

switch (true) {
  case celcius <= 0:
    res = "fahrenheit " + suhu.fahrenheit;
    break;
  case celcius >= 0 && celcius < 40:
    res = "kelvin " + suhu.kelvin;
    break;
  case celcius >= 40:
    res = "reamur " + suhu.reamur;
    break;

  default:
    console.log("suhu tidak sesuai");
}

console.log(res);
