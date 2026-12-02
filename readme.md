```mermaid
flowchart TD

    START@{shape : circle, label : "start"}
    INPUT@{shape : lean-r, label : "suhu" }
    CELCIUS@{ shape : rect, label : "C = 5/4 × suhu" }
    FAHRENHEIT@{ shape : rect, label : " F= (9/5 × C) + 32"}
    KELVIN@{ shape : rect, label : "K = C + 273,15" }
    HASIL@{shape : lean-r, label : "hasil" }
    FINISH@{shape : dbl-circ, label : "finish"}


    START-->INPUT
    INPUT-->CELCIUS
    CELCIUS-->FAHRENHEIT
    FAHRENHEIT-->KELVIN
    KELVIN-->HASIL
    HASIL-->FINISH

```
