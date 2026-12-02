let from = "r"
let to = "c"
let s = 5

let c = 0
let r = 0
let f = 0
let k = 0

const rumusc = {
    c : s,
    r : (4/5)*s,
    f : (9/5*s)+32,
    k : s+273.15
}

const rumusr = {
    c : (5/4)*s,
    r : s,
    f : (9/4*s)+32,
    k : (5/4*s)+273.15
}

if (from == "c") {
    c = rumusc.c
    r = rumusc.r
    f = rumusc.f
    k = rumusc.k
} else if (from == "r") {
    c = rumusr.c
    r = rumusr.r
    f = rumusr.f
    k = rumusr.k
} else {
    console.log("Not Found")
}

const suhu = [c, r, f, k]

if (to == "c"){
    console.log("C = ", suhu[0])
} else if (to == "r"){
    console.log("R = ", suhu[1])
} else if (to == "f") {
    console.log("F = ", suhu[2])
} else if (to == "k") {
    console.log("K = ", suhu[3])
} else {
    console.log("Not Found")
}