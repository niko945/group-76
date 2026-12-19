// let student = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 17,
//     city: "Tbilisi",
//     grade: 10,
//     average: 9.5,
//     isActive: true,
//     school: "Public School"
// }

// // 1. for...in-ით გამოიტანეთ ყველა key და value.
// for (let i in student) {
//     console.log(i, student[i])
// }

// // 2. გამოიტანეთ მხოლოდ string ტიპის მნიშვნელობები.
// for (let i in student) {
//     if (typeof student[i] === "string") {
//         console.log(student[i])
//     }
// }

// // 3. გამოიტანეთ მხოლოდ number ტიპის მნიშვნელობები.
// for (let i in student) {
//     if (typeof student[i] === "number") {
//         console.log(student[i])
//     }
// }
// // 4. დაითვალეთ, რამდენი string ტიპის მნიშვნელობაა ობიექტში.
// let stringCount = 0
// for (let i in student) {
//     if (typeof student[i] === "string") {
//         stringCount++
//     }
// }
// // 5. იპოვეთ ყველაზე დიდი რიცხვითი მნიშვნელობა.
// // 6. შეცვალეთ age და მიანიჭეთ ახალი მნიშვნელობა.
// student.age = 18

// // 7. დაამატეთ ახალი თვისება hobby.
// student.hobby = "Football"

// // 8. წაშალეთ school.
// delete student.school



// let player = {
//     username: "Shadow",
//     level: 15,
//     health: 100,
//     coins: 750,
//     weapon: "Sword",
//     isAlive: true,
//     speed: 20,
//     experience: 450
// }

// // 1. გამოიტანეთ ყველა თვისება.
// for (let i in player) {
//     console.log(i, player[i])
// }
// // 2. გამოიტანეთ მხოლოდ რიცხვითი მნიშვნელობები.
// for (let i in player) {
//     if (typeof player[i] === "number") {
//         console.log(player[i])
//     }
// }
// // 3. დაითვალეთ ყველა რიცხვითი მნიშვნელობის ჯამი.
// let sum = 0
// for (let i in player) {
//     if (typeof player[i] === "number") {
//         sum += player[i]
//     }
// }
// // 4. იპოვეთ ყველაზე პატარა რიცხვითი მნიშვნელობა.
// // 5. დაითვალეთ, რამდენი მნიშვნელობაა number ტიპის.
// numberCount = 0
// for (let i in player) {
//     if (typeof player[i] === "number") {
//         numberCount++
//     }
// }
// // 6. დაამატეთ armor მნიშვნელობით "Diamond".
// player.armor = "Diamond"
// // 7. შეცვალეთ health და მიანიჭეთ 80.
// player.health = 80
// // 8. წაშალეთ weapon.
// delete player.weapon



let restaurant = {
    name: "Food House",
    city: "Tbilisi",
    tables: 15,
    workers: 8,
    isOpen: true,
    rating: 4.8,
    phone: "555123456",
    dailyIncome: 2500,
    delivery: false
}

// 1. გამოიტანეთ ყველა key და value.
for (let i in restaurant) {
    console.log(i, restaurant[i])
}
// 2. გამოიტანეთ ყველა boolean ტიპის მნიშვნელობა.
for (let i in restaurant) {
    if (typeof restaurant[i] === "boolean") {
        console.log(restaurant[i])
    }
}
// 3. გამოიტანეთ ყველა number ტიპის მნიშვნელობა.
for (let i in restaurant) {
    if (typeof restaurant[i] === "number") {
        console.log(restaurant[i])
    }
}
// 4. დაითვალეთ რიცხვითი მნიშვნელობების ჯამი.
let rSum = 0
for (let i in restaurant) {
    if (typeof restaurant[i] === "number") {
        rSum += restaurant[i]
    }
}
// 5. გამოიტანეთ მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.
for (let i in restaurant) {
    if (typeof restaurant[i] === "number" && restaurant[i] > 10) {
        console.log(restaurant[i])
    }
}
// 6. დაითვალეთ, რამდენი boolean ტიპის მნიშვნელობაა.
let booleanCount = 0
for (let i in restaurant) {
    if (typeof restaurant[i] === "boolean") {
        booleanCount++
    }
}
// 7. დაამატეთ country: "Georgia".
restaurant.country = "Georgia"
// 8. შეცვალეთ dailyIncome და მიანიჭეთ 3500.
restaurant.dailyIncome = 3500
// 9. წაშალეთ phone.
delete restaurant.phone



// let data = {
//     name: "Goga",
//     age: 17,
//     city: "Tbilisi",
//     score1: 85,
//     score2: 95,
//     score3: 70,
//     isStudent: true,
//     isWorking: false,
//     hobby: "Programming",
//     experience: 2
// }


// // 1. გამოიტანეთ ყველა თვისება for...in ციკლით.
// for (let i in data) {
//     console.log(i, data[i])
// }
// // 2. ცალკე დაითვალეთ string, number და boolean ტიპის მნიშვნელობები.
// let sCount = 0
// let nCount = 0
// let bCount = 0
// for (let i in data) {
//     if (typeof data[i] === "string") {
//         sCount++
//     } else if (typeof data[i] === "number") {
//         nCount++
//     } else if (typeof data[i] === "boolean") {
//         bCount++
//     }
// }
// // 3. შეკრიბეთ ყველა რიცხვითი მნიშვნელობა.
// let tScore = 0
// for (let i in data) {
//     if (typeof data[i] === "number") {
//         tScore += data[i]
//     }
// }
// // 4. იპოვეთ ყველაზე დიდი რიცხვი.
// // 5. იპოვეთ ყველაზე პატარა რიცხვი.
// // 6. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა მნიშვნელობაც 80-ზე მეტია.
// for (let i in data) {
//     if (typeof data[i] === "number" && data[i] > 80) {
//         console.log(i, data[i])
//     }
// }
// // 7. დაამატეთ ახალი თვისება country.
// data.country = "Georgia"
// // 8. შეცვალეთ score2 და მიანიჭეთ 100.
// data.score2 = 100
// // 9. წაშალეთ isWorking.
// delete data.isWorking
// // 10. ბოლოს ხელახლა გამოიტანეთ განახლებული ობიექტი.
// console.log(data)

// let school = {
//     name: "Future School",
//     city: "Tbilisi",
//     studentCount: 850,
//     teacherCount: 45,
//     room1: 25,
//     room2: 30,
//     room3: 28,
//     isOpen: true,
//     director: "Giorgi",
//     schoolAge: 15
// }

// // 1. გამოიტანეთ ყველა key და value.
// for (let i in school) {
//     console.log(i, school[i])
// }
// // 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key მთავრდება სიტყვით Count.
// for (let i in school) {
//     if (i.endsWith("Count")) {
//         console.log(i, school[i])
//     }
// }
// // 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას room.
// for (let i in school) {
//     if (i.includes("room")) {
//         console.log(i, school[i])
//     }
// }
// // 4. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა value არის number ტიპის.
// for (let i in school) {
//     if (typeof school[i] === "number") {
//         console.log(i, school[i])
//     }
// }
// // 5. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს ასო o-ს.
// for (let i in school) {
//     if (i.includes("o")) {
//         console.log(i, school[i])
//     }
// }
// // 6. დაითვალეთ, რამდენი თვისების key იწყება ასო s-ით.
// let dCount = 0
// for (let i in school) {
//     if (i.startsWith("s")) {
//         dCount++
//     }
// }
// // 7. დაითვალეთ ყველა იმ ოთახის ტევადობის ჯამი, რომელთა key იწყება სიტყვით room.
// let sSum = 0
// for (let i in school) {
//     if (i.startsWith("room")) {
//         sSum += school[i]
//     }
// }


// let shop = {
//     name: "Tech World",
//     city: "Batumi",
//     phone: "555123456",
//     laptopPrice: 2500,
//     phonePrice: 1800,
//     mousePrice: 100,
//     keyboardPrice: 200,
//     isOpen: true,
//     owner: "Nika",
//     workers: 12
// }

// // 1. გამოიტანეთ ყველა key და value.
// for (let i in shop) {
//     console.log(i, shop[i])
// }
// // 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას Price.
// for (let i in shop) {
//     if (i.includes("Price")) {
//         console.log(i, shop[i])
//     }
// }
// // 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key მთავრდება სიტყვით Price და value მეტია 500-ზე.
// for (let i in shop) {
//     if (i.endsWith("Price") && shop[i] > 500) {
//         console.log(i, shop[i])
//     }   
// }
// // 4. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს ასო o-ს.
// for (let i in shop) {
//     if (i.includes("o")) {
//         console.log(i, shop[i])
//     }
// }
// // 5. დაითვალეთ, რამდენი თვისების value არის string ტიპის.
// let tCount = 0
// for (let i in shop) {
//     if (typeof shop[i] === "string") {
//         tCount++
//     }
// }
// // 6. შეკრიბეთ ყველა იმ პროდუქტის ფასი, რომელთა key მთავრდება სიტყვით Price.
// let totalPrice = 0
// for (let i in shop) {
//     if (i.endsWith("Price")) {
//         totalPrice += shop[i]
//     }
// }
// // 7. დაამატეთ monitorPrice: 900.
// shop.monitorPrice = 900
// // 8. შეცვალეთ mousePrice და მიანიჭეთ 150.
// shop.mousePrice = 150


// let player = {
//     username: "Shadow",
//     level: 25,
//     health: 100,
//     maxHealth: 150,
//     coins: 500,
//     weapon: "Sword",
//     weaponLevel: 5,
//     isAlive: true,
//     armor: "Diamond",
//     armorLevel: 8,
//     speed: 20
// }

// // 1. გამოიტანეთ ყველა თვისება.
// for (let i in player) {
//     console.log(i, player[i])
// }
// // 2. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key შეიცავს სიტყვას Level.
// for (let i in player) {
//     if (i.includes("Level")) {
//         console.log(i, player[i])
//     }
// }
// // 3. გამოიტანეთ მხოლოდ ის თვისებები, რომელთა key იწყება ასო w-ით.
// for (let i in player) {
//     if (i.startsWith("w")) {
//         console.log(i, player[i])
//     }
// }
// // 4. გამოიტანეთ ყველა რიცხვითი მნიშვნელობა, რომელთა key შეიცავს სიტყვას Health.
// for (let i in player) {
//     if (i.includes("Health") && typeof player[i] === "number") {
//         console.log(i, player[i])
//     }
// }
// // 5. დაითვალეთ იმ თვისებების რაოდენობა, რომელთა key მთავრდება სიტყვით Level.
// let lCount = 0
// for (let i in player) {
//     if (i.endsWith("Level")) {
//         lCount++
//     }
// }
// // 6. შეკრიბეთ ყველა რიცხვითი მნიშვნელობა, რომელთა key შეიცავს სიტყვას Level.
// let lSum = 0
// for (let i in player) {
//     if (i.includes("Level") && typeof player[i] === "number") {
//         lSum += player[i]
//     }
// }
// // 7. გამოიტანეთ ყველა თვისება, რომლის value არის boolean.
// for (let i in player) {
//     if (typeof player[i] === "boolean") {
//         console.log(i, player[i])
//     }
// }
// // 8. დაამატეთ damage: 75.
// player.damage = 75
// // 9. წაშალეთ armor.
// delete player.armor


// let data = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 17,
//     score1: 85,
//     score2: 95,
//     score3: 65,
//     exam1: 90,
//     exam2: 75,
//     isStudent: true,
//     isWorking: false,
//     city: "Tbilisi",
//     courseName: "JavaScript",
//     coursePrice: 500,
//     courseDuration: 6
// }

// // 1. გამოიტანეთ ყველა key და value.
// for (let i in data) {
//     console.log(i, data[i])
// }
// // 2. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს სიტყვას score.
// for (let i in data) {
//     if (i.includes("score")) {
//         console.log(i, data[i])
//     }
// }
// // 3. გამოიტანეთ ყველა თვისება, რომლის key შეიცავს სიტყვას exam.
// for (let i in data) {
//     if (i.includes("exam")) {
//         console.log(i, data[i])
//     }
// }
// // 4. შეკრიბეთ ყველა score-ით დაწყებული თვისების მნიშვნელობა.
// let fSum = 0
// for (let i in data) {
//     if (i.startsWith("score")) {
//         fSum += data[i]
//     }
// }
// // 5. შეკრიბეთ ყველა exam-ით დაწყებული თვისების მნიშვნელობა.
// let eSum = 0
// for (let i in data) {
//     if (i.startsWith("exam")) {
//         eSum += data[i]
//     }
// }   
// // 6. გამოიტანეთ ყველა თვისება, რომლის key მთავრდება სიტყვით Name.
// for (let i in data) {
//     if (i.endsWith("Name")) {
//         console.log(i, data[i])
//     }
// }
// // 7. გამოიტანეთ ყველა თვისება, რომლის value არის string ტიპის და key შეიცავს ასო c-ს.
// for (let i in data) {
//     if (typeof data[i] === "string" && i.includes("c")) {
//         console.log(i, data[i])
//     }
// }
// // 8. დაითვალეთ, რამდენი რიცხვითი მნიშვნელობაა ობიექტში.
// let uCount = 0
// for (let i in data) {
//     if (typeof data[i] === "number") {
//     uCount++
//     }
// }
// // 9. დაითვალეთ ყველა იმ თვისების რაოდენობა, რომელთა key შეიცავს ასო s-ს.
// let oCount = 0
// for (let i in data) {
//     if (i.includes("s")) {
//         sCount++
//     }
// }
// // 10. დაამატეთ country: "Georgia".
// data.country = "Georgia"
// // 11. შეცვალეთ coursePrice და მიანიჭეთ 700.
// data.coursePrice = 700
// // 12. წაშალეთ isWorking.
// delete data.isWorking