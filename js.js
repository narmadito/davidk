let a = 1
let b = 2
let c = 3
let d = 4
let e = 5
let f = 6
let g = 7
let h = 8
let i = 9
let j = 10

let x = a + b
let y = c + d
let z = e + f
let k = g + h
let m = i + j

let n1 = m - a
let n2 = k - b
let n3 = z - c
let n4 = y - d
let n5 = x - e

let r1 = a * b
let r2 = c * d
let r3 = e * f
let r4 = g * h
let r5 = i * j

let q1 = j / a
let q2 = h / b
let q3 = f / c
let q4 = d / d
let q5 = b / a

let name = "Dito"
let surname = "Narmania"
let city = "Tbilisi"
let country = "Georgia"

let full = name + " " + surname
let upper = full.toUpperCase()
let lower = full.toLowerCase()
let size = full.length

let age = 16
let adult = false

if (age >= 18) {
  adult = true
} else {
  adult = false
}

let score = 10
let grade = ""

if (score > 8) {
  grade = "A"
} else if (score > 6) {
  grade = "B"
} else {
  grade = "C"
}

let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]
let arr3 = [7, 8, 9]

let arr4 = arr1.concat(arr2)
let arr5 = arr4.concat(arr3)

let p = 0
while (p < arr5.length) {
  arr5[p] = arr5[p] + 1
  p = p + 1
}

let t = 0
for (let u = 0; u < 5; u++) {
  t = t + u
}

let s = 0
do {
  s = s + 1
} while (s < 3)

function add(x, y) {
  return x + y
}

function sub(x, y) {
  return x - y
}

function mul(x, y) {
  return x * y
}

function div(x, y) {
  return x / y
}

let v1 = add(1, 2)
let v2 = sub(5, 3)
let v3 = mul(2, 4)
let v4 = div(8, 2)

let user = {
  username: "dito",
  age: 16,
  active: true
}

let uName = user.username
let uAge = user.age
let uActive = user.active

let { username } = user
let { age: userAge } = user

let nums = [10, 20, 30, 40, 50]
let [a1, a2, a3, a4, a5] = nums

let plus = nums.map(n => n + 1)
let minus = nums.filter(n => n > 25)

let random = Math.random()
let floor = Math.floor(random * 10)
let ceil = Math.ceil(random * 10)
let round = Math.round(random * 10)

let flag = true
flag = !flag
flag = !flag

let count = 0
count = count + 1
count = count + 1
count = count + 1

let temp = 25
if (temp > 30) {
  temp = temp - 5
} else {
  temp = temp + 5
}

let total = 0
for (let i = 0; i < 10; i++) {
  total = total + i
}

let even = []
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    even.push(i)
  }
}

let odd = []
for (let i = 0; i < 10; i++) {
  if (i % 2 !== 0) {
    odd.push(i)
  }
}

let check = 5 === 5
let check2 = 5 !== 6
let check3 = 5 > 3
let check4 = 5 < 10

let logic1 = check && check3
let logic2 = check || check2
let logic3 = !check4
