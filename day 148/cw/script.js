let products = ["Laptop", "Phone",  "Tablet", "Headphones", "Keyboard", "Mouse", "Monitor", "Camera"]
let pro = products.find(product => product.length > 6)
let prod = products.some(product => product.startsWith("H"))
let apl = products.every(product => product.length >= 5)
console.log(pro)
console.log(prod)
console.log(apl)



let scores = [45, 82, 67, 95, 38, 100, 73, 55, 88, 29, 91, 64, 77]
scores.forEach(score => console.log(score))
let newS = scores.map(score => score + 5)
let highS = scores.filter(score => score > 70)
let lowS = scores.findIndex(score => score < 50)
let firstH = scores.find(score => score > 90)
let hasP = scores.some(score => score === 100)
let allA = scores.every(score => score > 20)
console.log(newS)
console.log(highS)
console.log(lowS)
console.log(firstH)
console.log(hasP)
console.log(allA)