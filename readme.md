# Flowchart Konversi Suhu Celcius

```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
c@{ shape: lean-r, label: "c" }
r@{ shape: rect, label: "r = (4/5)*c"}
f@{ shape: rect, label: "f = (9/5*c)+32"}
k@{ shape: rect, label: "k = c+273,15"}
or@{ shape: lean-r, label: "r" }
of@{ shape: lean-r, label: "f" }
ok@{ shape: lean-r, label: "k" }
stop@{ shape: framed-circle, label: "Stop" }

start --> c --> r --> f --> k --> or --> of --> ok --> stop

```