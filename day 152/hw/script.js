// const products = [
//     { name: "Laptop", price: 2500, category: "Electronics", stock: 5 },
//     { name: "Phone", price: 1200, category: "Electronics", stock: 0 },
//     { name: "Book", price: 30, category: "Education", stock: 12 },
//     { name: "Keyboard", price: 150, category: "Electronics", stock: 8 },
//     { name: "Notebook", price: 15, category: "Education", stock: 0 }
// ]


// // დავალებები:
// // 1. forEach-ის გამოყენებით გამოიტანეთ ველა პროდუქტის სახელი და ფასი.
// products.forEach(product => {
//     console.log(`Product Name: ${product.name}, Price: ${product.price}`)
// })
// // 2. filter-ით შექმენით ახალი მასივი, რომელშიც მხოლოდ საწყობში არსებული პროდუქტები იქნება.
// let inp = products.filter(product => product.stock > 0)
// // 3. map-ით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი 10%-ით გაზრდილი იქნება.
// let ind = products.map(product => {
//     return { ...product, price: product.price * 1.1 }
// })
// // 4. find-ით იპოვეთ პროდუქტი სახელად "Book".
// let bP = products.find(product => product.name === "Book")
// // 5. some-ით შეამოწმეთ, არსებობს თუ არა ისეთი პროდუქტი, რომლის მარაგი 0-ია.
// let hp = products.some(product => product.stock === 0)
// // 6. every-ით შეამოწმეთ, ყველა პროდუქტის ფასი 10-ზე მეტია თუ არა.
// let at = products.every(product => product.price > 10)
// // 7. for...in-ის გამოყენებით გამოიტანეთ პირველი პროდუქტის ყველა Key და Value.
// for (let i in products[0]) {
//     console.log(`${i}: ${products[0][i]}`)
// }




const students = [
    { name: "Goga", age: 16, grade: 95, subject: "JavaScript" },
    { name: "Nika", age: 17, grade: 72, subject: "Python" },
    { name: "Ana", age: 16, grade: 88, subject: "JavaScript" },
    { name: "Luka", age: 18, grade: 45, subject: "Python" },
    { name: "Mari", age: 17, grade: 100, subject: "JavaScript" }
]


// 1. forEach-ით გამოიტანეთ თითოეული მოსწავლის სახელი და შეფასება.
students.forEach((student => {
    console.log(`students Name: ${student.name}, grade: ${student.grade}`)
}))
// 2. filter-ით მიიღეთ მოსწავლეები, რომელთა შეფასება 80-ზე მეტია.
let dp = students.filter(student => student.grade > 80)
// 3. map-ით შექმენით ახალი მასივი, სადაც თითოეულ მოსწავლეს ექნება მხოლოდ name და grade.
let id = students.map(student => {
    return {name: student.name ,  grade: student.grade}
})
// 4. find-ით იპოვეთ პირველი მოსწავლე, რომელიც Python-ს სწავლობს.
let py = students.find(student => student.subject === "Python")
// 5. some-ით შეამოწმეთ, არსებობს თუ არა მოსწავლე, რომელსაც 50-ზე ნაკლები ქულა აქვს.
let hj = students.some(student => student.grade < 50)
// 6. every-ით შეამოწმეთ, ყველა მოსწავლე 15 წელზე უფროსია თუ არა.
let at = students.every(student => student.age > 15)
// 7. for...in-ით გამოიტანეთ მესამე მოსწავლის ყველა თვისება.
for(let i in students[0]){
    console.log(`${i} , ${students[2][i]}`)
}   