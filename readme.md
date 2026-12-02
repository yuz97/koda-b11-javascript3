```mermaid
flowchart TD

    START@{shape : circle, label : "start"}
    INPUT@{shape : lean-r, label : "C" }
    REAMUR@{ shape : rect, label : "R = 4/5 × C "}
    FAHRENHEIT@{ shape : rect, label : " F= (9/5 × C) + 32"}
    KELVIN@{ shape : rect, label : "K = C + 273,15" }
    KONDISI@{shape: diam, label : "suhu == suhuTarget" }
    OUTPUT@{shape : lean-r, label : "res" }
    OUTPUT2@{shape : lean-r, label : "suhu tidak sesuai" }
    FINISH@{shape : dbl-circ, label : "finish"}


    START-->INPUT
    INPUT-->REAMUR
    REAMUR-->FAHRENHEIT
    FAHRENHEIT-->KELVIN
    KELVIN-->KONDISI
    KONDISI--TRUE-->OUTPUT
    KONDISI--FALSE-->OUTPUT2
    OUTPUT-->FINISH
    OUTPUT2-->FINISH
```
