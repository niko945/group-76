// 1)შექმენით ობიექტი user, რომელსაც ექნება შემდეგი მონაცემები:
// - სახელი — "Goga"
// - გვარი — "Chalauri"
// - ასაკი — 21
// - ქალაქი — "Tbilisi"
// - მომხმარებლის სახელი — "goga123"
// - ელფოსტა — "goga@gmail.com"
// - არის თუ არა აქტიური — true
// დავალება:
// 1. ყველა მარტივი Key-ის მნიშვნელობა გამოიტანეთ Dot Notation-ით.
// 2. ყველა რთული Key-ის მნიშვნელობა გამოიტანეთ Bracket Notation-ით.
// 3. იგივე ობიექტიდან გამოიტანეთ ასაკი და ქალაქი Bracket Notation-ის გამოყენებით.

// let user = {
//     სახელი: "Goga",
//     გვარი: "Chalauri",
//     ასაკი: 21,
//     ქალაქი: "Tbilisi",
//     "მომხმარებლის სახელი": "goga123",
//     ელფოსტა: "goga@gmail.com",
//     "არის თუ არა აქტიური": true
// }
// console.log(user.სახელი)
// console.log(user.გვარი)
// console.log(user.ასაკი)
// console.log(user.ქალაქი)
// console.log(user["მომხმარებლის სახელი"])
// console.log(user.ელფოსტა)
// console.log(user["არის თუ არა აქტიური"])
// console.log(user["ასაკი"] + " " + user["ქალაქი"])


// 2)შექმენით ობიექტი school, რომელსაც ექნება:
// - name
// - address
// - "school name"
// - "school address"
// - students
// - "students count"
// - "is private"
// - "contact number"
// მიანიჭეთ თითოეულ Key-ს შესაბამისი მნიშვნელობა.
// დავალება:
// 1. გამოიტანეთ სკოლის სახელი.
// 2. გამოიტანეთ სკოლის მისამართი.
// 3. გამოიტანეთ მოსწავლეების რაოდენობა.
// 4. გამოიტანეთ არის თუ არა სკოლა კერძო.
// 5. გამოიტანეთ საკონტაქტო ნომერი.
// გამოიყენეთ ორივე ტიპის წვდომა — Dot და Bracket Notation.

// let school = {
//     name: "Tbilisi Public School",
//     address: "568 Rustaveli Ave, Tbilisi",
//     "school name": "Tbilisi Public School",
//     "school address": "568 Ristaveli Ave, Tbilisi",
//     students: 420,
//     "students count": 420,
//     "is private": false,
//     "contact number": "+995 123 456 789",
// }


// console.log(school.name)
// console.log(school.address)
// console.log(school.students)
// console.log(school["is private"])
// console.log(school["contact number"])

// 3)შექმენით ობიექტი computer, რომელსაც ექნება შემდეგი Key-ები:
// - brand
// - model
// - "processor name"
// - "RAM capacity"
// - "storage size"
// - price
// - "is gaming"
// - "screen size"
// - color
// დავალება:
// 1. გამოიტანეთ კომპიუტერის ბრენდი და მოდელი.
// 2. გამოიტანეთ პროცესორის სახელი.
// 3. გამოიტანეთ RAM-ის მოცულობა.
// 4. გამოიტანეთ მეხსიერების მოცულობა.
// 5. გამოიტანეთ კომპიუტერის ფასი.
// 6. გამოიტანეთ არის თუ არა Gaming კომპიუტერი.
// 7. ყველა მნიშვნელობა გამოიტანეთ შესაბამისი Notation-ის გამოყენებით.

// let computer = {
//     brand: "Dell",
//     model: "XPS 15",
//     "processor name": "Intel Core i9",
//     "RAM capacity": "32GB",
//     "storage size": "1tb SSD",
//     price: 4500,
//     "is gaming": true,
//     "screen size": "20 inches",
//     color: "black",
// }

// console.log(computer.brand)
// console.log(computer.model)
// console.log(computer["processor name"])
// console.log(computer["RAM capacity"])
// console.log(computer["storage size"])
// console.log(computer.price)
// console.log(computer["is gaming"])
// console.log(computer["screen size"])
// console.log(computer.color)



// 4)შექმენით ობიექტი profile.
// ობიექტს უნდა ჰქონდეს მინიმუმ 12 Key:
// - 6 მარტივი Key.
// - 6 რთული Key.
// გამოიყენეთ შემდეგი მონაცემები:
// - სახელი და გვარი
// - ასაკი
// - ქალაქი
// - მეგობრების რაოდენობა
// - გამომწერების რაოდენობა
// - "profile name"
// - "profile picture"
// - "account type"
// - "is verified"
// - "last active"
// - "total posts"
// - "email address"
// დავალება:
// გამოიტანეთ ყველა მნიშვნელობა console.log()-ის გამოყენებით.
// მარტივი Key-ებისთვის გამოიყენეთ Dot Notation, რთული Key-ებისთვის კი Bracket Notation.

// let profile = {
//     name: "Nika",
//     surname: "Mdivnai",
//     age: 16,
//     city: "Tbilisi",
//     friendsCount: 170,
//     subscribersCount: 0,
//     "profile name": "Nika Mdivnai",
//     "profile picture": "https://example.com/profile-picture.jpg",
//     "account type": "private",
//     "is verified": true,
//     "last active": "2026-11-12",
//     "total posts": 40,
//     "email address": "nika@gmail.com",
// }
// console.log(profile.name)
// console.log(profile.surname)
// console.log(profile.age)
// console.log(profile.city)   
// console.log(profile.friendsCount)
// console.log(profile.subscribersCount)
// console.log(profile["profile name"])
// console.log(profile["profile picture"])
// console.log(profile["account type"])
// console.log(profile["is verified"])
// console.log(profile["last active"])
// console.log(profile["total posts"])
// console.log(profile["email address"])



// 5)შექმენით ობიექტი product, რომელსაც ექნება:
// - id
// - name
// - category
// - price
// - color
// - "product name"
// - "product category"
// - "old price"
// - "new price"
// - "discount percent"
// - "in stock"
// - "product code"
// დავალება:
// 1. შექმენით ობიექტი ყველა მოცემული Key-ით.
// 2. გამოიტანეთ ყველა მარტივი Key-ის მნიშვნელობა Dot Notation-ით.
// 3. გამოიტანეთ ყველა რთული Key-ის მნიშვნელობა Bracket Notation-ით.
// 4. ცალკე გამოიტანეთ პროდუქტის ძველი და ახალი ფასი.
// let product = {
//     id: 1,
//     name: "iPhone 14 pro",
//     category: "Smartphone",
//     price: 1199,
//     color: "black",
//     "product name": "iPhone 14 pro",
//     "product category": "Smartphone",
//     "old price": 1499,
//     "new price": 1199,
//     "discount percent": 8,
//     "in stock": true,
//     "product code": "1538",
// }
// console.log(product.id)
// console.log(product.name)
// console.log(product.category)
// console.log(product.price)
// console.log(product.color)
// console.log(product["product name"])
// console.log(product["product category"])
// console.log(product["old price"])
// console.log(product["new price"])


// 6)შექმენით ობიექტი car, რომელსაც ექნება მინიმუმ 15 განსხვავებული Key.

// პირობები:
// - გამოიყენეთ მინიმუმ 7 მარტივი Key.
// - გამოიყენეთ მინიმუმ 8 რთული Key.
// - მნიშვნელობებად გამოიყენეთ String, Number და Boolean ტიპები.
// - ყველა Key-ს მიანიჭეთ შესაბამისი მნიშვნელობა.
// დავალება:
// 1. გამოიტანეთ ავტომობილის ბრენდი, მოდელი და გამოშვების წელი.
// 2. გამოიტანეთ ძრავის მოცულობა.
// 3. გამოიტანეთ საწვავის ტიპი.
// 4. გამოიტანეთ ავტომობილის ფასი.
// 5. გამოიტანეთ არის თუ არა ავტომობილი ავტომატური გადაცემათა კოლოფით.
// 6. გამოიტანეთ მანქანის ფერი.
// 7. გამოიტანეთ ყველა დარჩენილი მონაცემიც.


// let car = {
//     brand: "Toyota",
//     model: "Camry",
//     year: 2026,
//     engineCapacity: "5.0L",
//     fuelType: "Gasoline",
//     price: 30000,
//     "is automatic": true,
//     color: "black",
//     "number of doors": 4,
//     "trunk capacity": "19 cu ft",
//     "mileage": 12000,
//     "warranty": "3 years",
//     "is electric": false,
//     "has sunroof": true,
//     "tire type": "All-season",
// }

// console.log(car.brand)
// console.log(car.model)
// console.log(car.year)
// console.log(car.engineCapacity)
// console.log(car.fuelType)
// console.log(car.price)
// console.log(car["is automatic"])
// console.log(car.color)
// console.log(car["number of doors"])
// console.log(car["trunk capacity"])
// console.log(car["mileage"])
// console.log(car["warranty"])    
