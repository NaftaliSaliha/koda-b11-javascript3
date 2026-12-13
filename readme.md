<<<<<<< HEAD
# Flowchart Konversi Suhu Celcius

```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
from@{ shape: lean-r, label: "from" }
to@{ shape: lean-r, label: "to" }
temp@{ shape: lean-r, label: "s" }

rumuscc@{ shape: rect, label: "rumusc.c = s"}
rumuscr@{ shape: rect, label: "rumusc.r = (4/5)*s"}
rumuscf@{ shape: rect, label: "rumusc.f = (9/5*s)+32"}
rumusck@{ shape: rect, label: "rumusc.k = s+273,15"}

rumusrc@{ shape: rect, label: "rumusc.c = (5/4)*s"}
rumusrr@{ shape: rect, label: "rumusc.r = s"}
rumusrf@{ shape: rect, label: "rumusc.f = (9/4*s)+32"}
rumusrk@{ shape: rect, label: "rumusc.k = (5/4*s)+273.15"}

fc@{ shape: diam, label: "from == \"c\"" }
fr@{ shape: diam, label: "from == \"r\"" }
tc@{ shape: diam, label: "to == \"c\"" }
tr@{ shape: diam, label: "to == \"r\"" }
tf@{ shape: diam, label: "to == \"f\"" }
tk@{ shape: diam, label: "to == \"k\"" }
fail2@{ shape: lean-r, label: "Not Found" }

pcc@{ shape: rect, label: "c = rumusc.c" }
pcr@{ shape: rect, label: "r = rumusc.r" }
pcf@{ shape: rect, label: "f = rumusc.f" }
pck@{ shape: rect, label: "k = rumusc.k" }

prc@{ shape: rect, label: "c = rumusr.c" }
prr@{ shape: rect, label: "r = rumusr.r" }
prf@{ shape: rect, label: "f = rumusr.f" }
prk@{ shape: rect, label: "k = rumusr.k" }

fail@{ shape: lean-r, label: "Not Found" }
oc@{ shape: lean-r, label: "c" }
or@{ shape: lean-r, label: "r" }
of@{ shape: lean-r, label: "f" }
ok@{ shape: lean-r, label: "k" }

stop@{ shape: framed-circle, label: "Stop" }

start --> from --> to --> s --> rumuscc --> rumuscr --> rumuscf --> rumusck --> rumusrc --> rumusrr --> rumusrf --> rumusrk --> fc
fc -- ya --> pcc --> pcr --> pcf --> pck --> tc
tc -- ya --> oc --> stop
tc -- tidak --> tr
tr -- ya --> or --> stop
tr -- tidak --> tf
tf -- ya --> of --> stop
tf -- tidak --> tk
tk -- ya --> ok --> stop
tk -- tidak --> fail2 --> stop
fc -- tidak --> fr
fr -- ya --> prc --> prr --> prf --> prk --> tc
fr -- tidak --> fail --> stop

=======
# Flowchart Konversi Suhu Celcius

```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
from@{ shape: lean-r, label: "from" }
to@{ shape: lean-r, label: "to" }
s@{ shape: lean-r, label: "s" }

rumuscc@{ shape: rect, label: "rumusc.c = s"}
rumuscr@{ shape: rect, label: "rumusc.r = (4/5)*s"}
rumuscf@{ shape: rect, label: "rumusc.f = (9/5*s)+32"}
rumusck@{ shape: rect, label: "rumusc.k = s+273,15"}

rumusrc@{ shape: rect, label: "rumusc.c = (5/4)*s"}
rumusrr@{ shape: rect, label: "rumusc.r = s"}
rumusrf@{ shape: rect, label: "rumusc.f = (9/4*s)+32"}
rumusrk@{ shape: rect, label: "rumusc.k = (5/4*s)+273.15"}

fc@{ shape: diam, label: "from == \"c\"" }
fr@{ shape: diam, label: "from == \"r\"" }
tc@{ shape: diam, label: "to == \"c\"" }
tr@{ shape: diam, label: "to == \"r\"" }
tf@{ shape: diam, label: "to == \"f\"" }
tk@{ shape: diam, label: "to == \"k\"" }
fail2@{ shape: lean-r, label: "Not Found" }

pcc@{ shape: rect, label: "c = rumusc.c" }
pcr@{ shape: rect, label: "r = rumusc.r" }
pcf@{ shape: rect, label: "f = rumusc.f" }
pck@{ shape: rect, label: "k = rumusc.k" }

prc@{ shape: rect, label: "c = rumusr.c" }
prr@{ shape: rect, label: "r = rumusr.r" }
prf@{ shape: rect, label: "f = rumusr.f" }
prk@{ shape: rect, label: "k = rumusr.k" }

fail@{ shape: lean-r, label: "Not Found" }
oc@{ shape: lean-r, label: "c" }
or@{ shape: lean-r, label: "r" }
of@{ shape: lean-r, label: "f" }
ok@{ shape: lean-r, label: "k" }

stop@{ shape: framed-circle, label: "Stop" }

start --> from --> to --> s --> rumuscc --> rumuscr --> rumuscf --> rumusck --> rumusrc --> rumusrr --> rumusrf --> rumusrk --> fc
fc -- ya --> pcc --> pcr --> pcf --> pck --> tc
tc -- ya --> oc --> stop
tc -- tidak --> tr
tr -- ya --> or --> stop
tr -- tidak --> tf
tf -- ya --> of --> stop
tf -- tidak --> tk
tk -- ya --> ok --> stop
tk -- tidak --> fail2 --> stop
fc -- tidak --> fr
fr -- ya --> prc --> prr --> prf --> prk --> tc
fr -- tidak --> fail --> stop

>>>>>>> c9517db1df531724b86509fed965b9fe3365d5af
```