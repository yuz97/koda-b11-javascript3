```mermaid
flowchart TD

    START@{shape : circle, label : "start"}
    INPUT@{shape : lean-r, label : "C" }
    REAMUR@{ shape : rect, label : "R = 4/5 × C "}
    FAHRENHEIT@{ shape : rect, label : " F= (9/5 × C) + 32"}
    KELVIN@{ shape : rect, label : "K = C + 273,15" }
    HASIL@{shape : lean-r, label : "hasil" }
    FINISH@{shape : dbl-circ, label : "finish"}


    START-->INPUT
    INPUT-->REAMUR
    REAMUR-->FAHRENHEIT
    FAHRENHEIT-->KELVIN
    KELVIN-->HASIL
    HASIL-->FINISH

```
