// buat program array object dengan satuan suhu Celcius,F,Kelvin
// input 1 output 3

//buat juga flowchart

let celcius = 21;
const reamur = (4 / 5) * celcius;
const fahrenheit = (9 / 5) * celcius + 32;
const kelvin = celcius + 273.15;

const suhu = [
  { satuan: "celcius", nilai: celcius },
  { satuan: "reamur", nilai: reamur },
  { satuan: "fahrenheit", nilai: fahrenheit },
  { satuan: "kelvin", nilai: kelvin },
];

console.log(
  suhu[1].satuan,
  suhu[1].nilai,
  suhu[2].satuan,
  suhu[2].satuan,
  suhu[3].nilai,
  suhu[3].satuan,
);

// console.log(suhu[1].satuan, suhu[1].nilai, suhu[1].satuan);
// console.log(suhu[2].satuan, suhu[2].nilai, suhu[2].satuan);
// console.log(suhu[3].satuan, suhu[3].nilai, suhu[3].satuan);
