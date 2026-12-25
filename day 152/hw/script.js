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




// const students = [
//     { name: "Goga", age: 16, grade: 95, subject: "JavaScript" },
//     { name: "Nika", age: 17, grade: 72, subject: "Python" },
//     { name: "Ana", age: 16, grade: 88, subject: "JavaScript" },
//     { name: "Luka", age: 18, grade: 45, subject: "Python" },
//     { name: "Mari", age: 17, grade: 100, subject: "JavaScript" }
// ]


// // 1. forEach-ით გამოიტანეთ თითოეული მოსწავლის სახელი და შეფასება.
// students.forEach((student => {
//     console.log(`students Name: ${student.name}, grade: ${student.grade}`)
// }))
// // 2. filter-ით მიიღეთ მოსწავლეები, რომელთა შეფასება 80-ზე მეტია.
// let dp = students.filter(student => student.grade > 80)
// // 3. map-ით შექმენით ახალი მასივი, სადაც თითოეულ მოსწავლეს ექნება მხოლოდ name და grade.
// let id = students.map(student => {
//     return {name: student.name ,  grade: student.grade}
// })
// // 4. find-ით იპოვეთ პირველი მოსწავლე, რომელიც Python-ს სწავლობს.
// let py = students.find(student => student.subject === "Python")
// // 5. some-ით შეამოწმეთ, არსებობს თუ არა მოსწავლე, რომელსაც 50-ზე ნაკლები ქულა აქვს.
// let hj = students.some(student => student.grade < 50)
// // 6. every-ით შეამოწმეთ, ყველა მოსწავლე 15 წელზე უფროსია თუ არა.
// let at = students.every(student => student.age > 15)
// // 7. for...in-ით გამოიტანეთ მესამე მოსწავლის ყველა თვისება.
// for(let i in students[0]){
//     console.log(`${i} , ${students[2][i]}`)
// }   


// const cars = [
//     { brand: "BMW", model: "M5", year: 2020, price: 45000, automatic: true },
//     { brand: "Mercedes", model: "C63", year: 2018, price: 38000, automatic: true },
//     { brand: "Toyota", model: "Camry", year: 2022, price: 28000, automatic: false },
//     { brand: "Audi", model: "RS7", year: 2021, price: 60000, automatic: true },
//     { brand: "Honda", model: "Civic", year: 2015, price: 12000, automatic: false }
// ]


// // დავალებები:
// // 1. forEach-ით გამოიტანეთ თითოეული მანქანის სრული ინფორმაცია.
// cars.forEach((cars => {
//     console.log(`car's name ${cars.brand} , car's model ${cars.model} , car's year ${cars.year} , car's price ${cars.price} , car's automatic ${cars.automatic}`)
// }))
// // 2. filter-ით მიიღეთ 2020 წლის ან უფრო ახალი მანქანები.
// let fp = cars.filter(cars => cars.year >= 2020)
// // 3. filter-ით მიიღეთ მხოლოდ ავტომატური გადაცემათა კოლოფის მქონე მანქანები.
// let ac = cars.filter(cars => cars.automatic === true)
// // 4. map-ით შექმენით მასივი, რომელშიც თითოეული მანქანა წარმოდგენილი იქნება ასეთი ტექსტით: "BMW M5 - 45000$".
// let cn = cars.map(cars => `${cars.brand} ${cars.model} - ${cars.price}$`)
// // 5. find-ით იპოვეთ Toyota-ს მანქანა.
// let toyota = cars.find(cars => cars.brand === "Toyota")
// // 6. some-ით შეამოწმეთ, არსებობს თუ არა 50 000-ზე ძვირადღირებული მანქანა.
// let ec = cars.some(cars => cars.price > 50000)
// // 7. every-ით შეამოწმეთ, ყველა მანქანა 2010 წლის შემდეგ არის გამოშვებული?
// let an = cars.every(cars => cars.year > 2010)
// // 8. for...in-ით გამოიტანეთ ყველაზე ძვირადღირებული მანქანის ყველა თვისება.
// for (let i in cars) {
//     console.log(i, cars[i])
// }


// const games = [
//     { title: "Minecraft", rating: 9.5, players: 120000, genre: "Adventure" },
//     { title: "GTA V", rating: 9.2, players: 95000, genre: "Action" },
//     { title: "FIFA", rating: 7.8, players: 70000, genre: "Sports" },
//     { title: "CS2", rating: 8.7, players: 150000, genre: "Shooter" },
//     { title: "Fortnite", rating: 8.9, players: 200000, genre: "Action" }
// ]


// // დავალებები:
// // 1. forEach-ით გამოიტანეთ ყველა თამაშის სახელი და რეიტინგი.
// games.forEach(game => {
//     console.log(`game's name ${game.title} , game's rating ${game.rating} `)
// })
// // 2. filter-ით მიიღეთ თამაშები, რომელთა რეიტინგი 9-ზე მეტია.
// let hg = games.filter(game => game.rating > 9)
// // 3. map-ით შექმენით ახალი მასივი, სადაც ყველა თამაშის რეიტინგს 0.5 დაემატება.
// let u = games.map(game => game.rating + 0.5)
// // 4. find-ით იპოვეთ თამაში, რომლის ჟანრია "Shooter".
// let se = games.find(game => game.genre === "Shooter")
// // 5. some-ით შეამოწმეთ, არსებობს თუ არა თამაში, რომელსაც 100 000-ზე მეტი მოთამაშე ჰყავს.
// let ms = games.some(game => game.players > 100000)
// // 6. every-ით შეამოწმეთ, ყველა თამაშის რეიტინგი 7-ზე მეტია თუ არა.
// let ag = games.every(game => game.rating > 7)
// // 7. for...in-ით გამოიტანეთ ყველაზე მაღალი რეიტინგის მქონე თამაშის ყველა თვისება.
// for (let i in games) {
//     console.log(i, games[i])
// }


// const rooms = [
//     { room: 101, type: "Standard", price: 100, booked: true, guests: 2 },
//     { room: 102, type: "VIP", price: 300, booked: false, guests: 0 },
//     { room: 103, type: "Standard", price: 120, booked: false, guests: 0 },
//     { room: 104, type: "Luxury", price: 500, booked: true, guests: 4 },
//     { room: 105, type: "VIP", price: 350, booked: true, guests: 3 }
// ]


// // დავალებები:
// // 1. forEach-ით გამოიტანეთ ყველა ოთახის ნომერი, ტიპი და ფასი.
// rooms.forEach(room => {
//     console.log(`room's room ${room.room} , room's type ${room.type} , room's price ${room.price}`)
// })
// // 2. filter-ით მიიღეთ მხოლოდ თავისუფალი ოთახები.
// let fv = rooms.filter(room => room.booked === false)
// // 3. filter-ით მიიღეთ ყველა დაჯავშნილი ოთახი, რომელშიც 2-ზე მეტი სტუმარია.
// let bs = rooms.filter(room => room.booked === true && room.guests > 2)
// // 4. map-ით შექმენით ახალი მასივი, სადაც თითოეული ოთახი წარმოდგენილი იქნება ტექსტით: "Room 101 - Standard - 100$".
// let rs = rooms.map(room =>`Room ${room.room} - ${room.type} - ${room.price}$`)
// // 5. find-ით იპოვეთ პირველი VIP ოთახი.
// let vs = rooms.find(room => room.type === "VIP")
// // 6. some-ით შეამოწმეთ, არსებობს თუ არა ოთახი, რომლის ფასიც 400-ზე მეტია.
// let es = rooms.some(room => room.price > 400)
// // 7. every-ით შეამოწმეთ, ყველა ოთახის ფასი 50-ზე მეტია თუ არა.
// let as = rooms.every(room => room.price > 50)
// // 8. for...in-ით გამოიტანეთ მეოთხე ოთახის ყველა Key და Value.
// for (let i in rooms[3]) {
//     console.log(key, rooms[3][i])
// }
// // 9. filter-ით მიიღეთ მხოლოდ თავისუფალი VIP ოთახები.
// let fs = rooms.filter(room => room.type === "VIP" && room.booked === false)
// // 10. map-ით შექმენით ახალი მასივი, სადაც ყველა ოთახის ფასი 20-ით იქნება გაზრდილი.
// let is = rooms.map(room => ({price: room.price + 20}))


// const products = [
//     { name: "Laptop", price: 2500, category: "Electronics", stock: 4, rating: 4.8 },
//     { name: "Phone", price: 1200, category: "Electronics", stock: 0, rating: 4.5 },
//     { name: "Book", price: 30, category: "Education", stock: 20, rating: 4.9 },
//     { name: "Keyboard", price: 150, category: "Electronics", stock: 7, rating: 3.8 },
//     { name: "Chair", price: 400, category: "Furniture", stock: 3, rating: 4.2 },
//     { name: "Desk", price: 700, category: "Furniture", stock: 0, rating: 4.6 },
//     { name: "Mouse", price: 80, category: "Electronics", stock: 15, rating: 4.7 }
// ];


// // დავალებები:
// // 1. filter-ით მიიღეთ ყველა პროდუქტი, რომელიც საწყობშია და მისი რეიტინგი 4.5-ზე მეტია.
// let ac = products.filter(product => product.stock > 0 && product.rating > 4.5)
// // 2. map-ით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი 15%-ით იქნება გაზრდილი.
// let ic = products.map(product => ({price: product.price * 1.15}))
// // 3. filter-ით მიიღეთ Electronics კატეგორიის პროდუქტები, რომელთა ფასი 1000-ზე ნაკლებია.
// let ec= products.filter(product => product.category === "Electronics" && product.price < 1000)
// // 4. find-ით იპოვეთ პირველი პროდუქტი, რომლის მარაგიც 10-ზე მეტია.
// let pc = products.find(product => product.stock > 10)
// // 5. findIndex-ით იპოვეთ პროდუქტის ინდექსი, რომლის სახელია "Desk".
// let dc= products.findIndex(product => product.name === "Desk")
// // 6. some-ით შეამოწმეთ, არსებობს თუ არა ისეთი პროდუქტი, რომლის რეიტინგი 4.9-ია.
// let hc = products.some(product => product.rating === 4.9)
// // 7. every-ით შეამოწმეთ, ყველა პროდუქტს აქვს თუ არა 0-ზე მეტი ფასი.
// let av = products.every(product => product.price > 0)
// // 8. forEach-ით გამოთვალეთ თითოეული პროდუქტის საერთო ღირებულება საწყობში (ფასი გამრავლებული მარაგზე) და გამოიტანეთ პროდუქტის სახელთან ერთად.
// products.forEach(product => {
//     console.log(product.name, product.price * product.stock)
// })
// // 9. for...in-ით გამოიტანეთ ყველა თვისება იმ პროდუქტისა, რომელსაც ყველაზე მაღალი ფასი აქვს.
// for (let i in ms) {
//     console.log(i, ms[i])
// }



// const players = [
//     { name: "Giorgi", age: 24, position: "Forward", goals: 18, assists: 7, salary: 5000, injured: false },
//     { name: "Nika", age: 27, position: "Midfielder", goals: 8, assists: 15, salary: 4500, injured: false },
//     { name: "Luka", age: 21, position: "Defender", goals: 2, assists: 4, salary: 3000, injured: true },
//     { name: "Data", age: 29, position: "Forward", goals: 22, assists: 5, salary: 7000, injured: false },
//     { name: "Ana", age: 23, position: "Midfielder", goals: 6, assists: 12, salary: 4000, injured: false },
//     { name: "Mari", age: 25, position: "Defender", goals: 1, assists: 8, salary: 3500, injured: true },
//     { name: "Saba", age: 20, position: "Forward", goals: 11, assists: 3, salary: 3800, injured: false }
// ]


// // დავალებები:
// // 1. მიიღეთ ყველა ჯანმრთელი თავდამსხმელი, რომელსაც 10-ზე მეტი გოლი აქვს გატანილი.
// let ha = players.filter(player => player.position === "Forward" && player.goals > 10 && player.injured === false)
// // 2. მიიღეთ ნახევარმცველები, რომლებსაც 10-ზე მეტი საგოლე გადაცემა აქვთ.
// let ma = players.filter(player => player.position === "Midfielder" && player.assists > 10)
// // 3. შექმენით ახალი მასივი, სადაც თითოეულ ფეხბურთელს დაემატება totalContribution, რომელიც გოლებისა და საგოლე გადაცემების ჯამი იქნება.
// let ps = players.map(player => ({ totalContribution: player.goals + player.assists }))
// // 4. შექმენით ახალი მასივი, რომელშიც მხოლოდ ფეხბურთელების სახელები და პოზიციები იქნება.
// let pd = players.map(player => ({name: player.name, position: player.position}))
// // 5. იპოვეთ პირველი ფეხბურთელი, რომელსაც 20-ზე მეტი გოლი აქვს გატანილი.
// let hd = players.find(player => player.goals > 20)
// // 6. იპოვეთ ყველაზე დაბალი ხელფასის მქონე ფეხბურთელის ინდექსი.
// let lv = players.findIndex(player => player.salary === Math.min(...players.map(player => player.salary)))
// // 7. შეამოწმეთ, არსებობს თუ არა ფეხბურთელი, რომელსაც 15-ზე მეტი გოლი და 10-ზე მეტი საგოლე გადაცემა აქვს.
// let bc = players.some(player => player.goals > 15 && player.assists > 10)
// // 8. შეამოწმეთ, ყველა ფეხბურთელის ხელფასი 3000-ზე მეტია თუ არა.
// let ax = players.every(player => player.salary > 3000)
// // 9. გამოიტანეთ ყველა ფეხბურთელის სახელი და მისი ჯამური შედეგი (გოლები + საგოლე გადაცემები).
// players.forEach(player => {
//     console.log(player.name, player.goals + player.assists)
// })
// // 10. for...in-ით გამოიტანეთ ყველა თვისება იმ ფეხბურთელისა, რომელსაც ყველაზე მეტი გოლი აქვს.
// for (let i in players) {
//     console.log(i, players[i])
// }
// // 11. შექმენით ახალი მასივი, სადაც ყველა ფეხბურთელის ხელფასი 20%-ით გაიზრდება.
// let ia = players.map(player => ({salary: player.salary * 1.2}))
// // 12. მიიღეთ ყველა ფეხბურთელი, რომელიც ან თავდამსხმელია, ან ნახევარმცველი, მაგრამ ტრავმირებული არ არის.
// let sc = players.filter(player => (player.position === "Forward" || player.position === "Midfielder") && player.injured === false)

