let c = 20
let r = 0
let f = 0
let k = 0

const rumus = {
    r : (4/5)*c,
    f : (9/5*c)+32,
    k : c+273.15
}

r = rumus.r
f = rumus.f
k = rumus.k

const suhu = [r, f, k]

console.log("R = ", suhu[0])
console.log("F = ", suhu[1])
console.log("K = ", suhu[2])