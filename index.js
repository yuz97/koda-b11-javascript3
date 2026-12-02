// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let input = 10;
const celcius = (5 / 4) * input;
const fahrenheit = (celcius * 9) / 5 + 32;
const kelvin = celcius + 273.15;

const suhu = [
  { satuan: "celcius", simbol: "C", nilai: celcius },
  { satuan: "fahrenheit", simbol: "F", nilai: fahrenheit },
  { satuan: "kelvin", simbol: "K", nilai: kelvin },
];

console.log(
  suhu[0].satuan,
  suhu[0].simbol,
  suhu[0].nilai,
  suhu[1].satuan,
  suhu[1].simbol,
  suhu[1].nilai,
  suhu[2].satuan,
  suhu[2].simbol,
  suhu[2].nilai,
);
