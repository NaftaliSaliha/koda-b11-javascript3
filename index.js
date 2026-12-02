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

switch (from) {
    case "c":
        c = rumusc.c
        r = rumusc.r
        f = rumusc.f
        k = rumusc.k
        break
    case "r":
        c = rumusr.c
        r = rumusr.r
        f = rumusr.f
        k = rumusr.k
        break
    default:
        console.log("Not Found")
}

const suhu = [c, r, f, k]

switch (to) {
    case "c":
        console.log("C = ", suhu[0])
        break
    case "r":
        console.log("R = ", suhu[1])
        break
    case "f":
        console.log("R = ", suhu[2])
        break
    case "k":
        console.log("R = ", suhu[3])
        break
    default:
        console.log("Not Found")
}