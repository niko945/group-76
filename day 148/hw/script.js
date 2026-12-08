// 1)let products = [
//   "Laptop",
//   "Phone",
//   "Tablet",
//   "Headphones",
//   "Monitor",
//   "Keyboard",
//   "Mouse",
//   "Smartwatch"
// ];

// let prices = [2500, 1200, 800, 150, 900, 100, 50, 300];

// let quantities = [5, 12, 3, 20, 0, 15, 30, 8];


// შეასრულეთ შემდეგი დავალებები:
// 1. forEach()-ის გამოყენებით გამოიტანეთ თითოეული პროდუქტის სახელი, ფასი და რაოდენობა.
// 2. map()-ის გამოყენებით შექმენით ახალი მასივი, სადაც თითოეული პროდუქტის ფასი გაზრდილი იქნება 15%-ით.
// 3. filter()-ის გამოყენებით მიიღეთ მხოლოდ ის პროდუქტები, რომელთა ფასი 500-ზე მეტია.
// 4. filter()-ის გამოყენებით მიიღეთ პროდუქტები, რომელთა რაოდენობა 5-ზე მეტია.
// 5. find()-ის გამოყენებით იპოვეთ პირველი პროდუქტი, რომლის ფასი 1000-ზე მეტია.
// 6. findIndex()-ის გამოყენებით იპოვეთ იმ პროდუქტის ინდექსი, რომლის რაოდენობა 0-ის ტოლია.
// 7. some()-ის გამოყენებით შეამოწმეთ, არსებობს თუ არა პროდუქტი, რომლის ფასი 2000-ზე მეტია.
// 8. every()-ის გამოყენებით შეამოწმეთ, ყველა პროდუქტის რაოდენობა 0-ზე მეტია თუ არა.
// 9. საბოლოოდ, გამოიტანეთ ყველა მიღებული შედეგი კონსოლში.

// let products = ["Laptop", "Phone", "Tablet", "Headphones", "Monitor", "Keyboard", "Mouse", "Smartwatch"]
// let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]
// let quantities = [5, 12, 3, 20, 0, 15, 30, 8]

// forEach((product, index) => {
//     console.log(`Product: ${product}, Price: ${prices[index]}, Quantity: ${quantities[index]}`)
// })

// let iP = prices.map(price => price * 1.15)
// let eP = products.filter((product, index) => prices[index] > 500)
// let aP = products.filter((product, index) => quantities[index] > 5)
// let fP = products.find((product, index) => prices[index] > 1000)
// let oI = products.findIndex((product, index) => quantities[index] === 0)
// let hP = prices.some(price => price > 2000)
// let aS = quantities.every(quantity => quantity > 0)
// console.log(iP)
// console.log(eP)
// console.log(aP)
// console.log(fP)
// console.log(oI)
// console.log(hP)
// console.log(aS)

// 2)let students = [
//   "Goga",
//   "Nika",
//   "Saba",
//   "Dachi",
//   "Ana",
//   "Luka",
//   "Mariam",
//   "Giorgi"
// ];

// let scores = [95, 67, 42, 88, 100, 55, 73, 35];

// let attendance = [90, 75, 60, 95, 100, 80, 85, 50];


// შეასრულეთ შემდეგი დავალებები:
// 1. forEach()-ის გამოყენებით გამოიტანეთ თითოეული მოსწავლის სახელი, ქულა და დასწრების პროცენტი.
// 2. map()-ის გამოყენებით შექმენით ახალი მასივი, სადაც თითოეული მოსწავლის ქულას დამატებული ექნება 5 ბონუს ქულა.
// 3. filter()-ის გამოყენებით მიიღეთ იმ მოსწავლეების სახელები, რომლებმაც 70-ზე მეტი ქულა მიიღეს.
// 4. filter()-ის გამოყენებით მიიღეთ იმ მოსწავლეების სახელები, რომელთა დასწრება 80%-ზე მეტია.
// 5. find()-ის გამოყენებით იპოვეთ პირველი მოსწავლე, რომელმაც 90-ზე მეტი ქულა მიიღო.
// 6. findIndex()-ის გამოყენებით იპოვეთ იმ მოსწავლის ინდექსი, რომლის ქულაც 50-ზე ნაკლებია.
// 7. some()-ის გამოყენებით შეამოწმეთ, არის თუ არა ისეთი მოსწავლე, რომელსაც 100 ქულა აქვს მიღებული.
// 8. every()-ის გამოყენებით შეამოწმეთ, ყველა მოსწავლეს აქვს თუ არა 50-ზე მეტი ქულა.
// 9. every()-ის გამოყენებით შეამოწმეთ, ყველა მოსწავლის დასწრება 60%-ზე მეტია თუ არა.

// let students = ["Goga", "Nika", "Saba", "Dachi", "Ana", "Luka", "Mariam", "Giorgi"]
// let scores = [95, 67, 42, 88, 100, 55, 73, 35]
// let attendance = [90, 75, 60, 95, 100, 80, 85, 50]
// students.forEach((student, index) => {
//     console.log(`Student: ${student}, Score: ${scores[index]}, Attendance: ${attendance[index]}%`)
// })

// let bS = scores.map(score => score + 5)
// let hS = students.filter((student, index) => scores[index] > 70)
// let hA = students.filter((student, index) => attendance[index] > 80)
// let fS = students.find((student, index) => scores[index] > 90)
// let lI = students.findIndex((student, index) => scores[index] < 50)
// let pS = scores.some(score => score === 100)
// let aS = scores.every(score => score > 50)
// let aA = attendance.every(attend => attend > 60)

// console.log(bS)
// console.log(hS)
// console.log(hA)
// console.log(fS)
// console.log(lI)
// console.log(pS)
// console.log(aS)
// console.log(aA)

// 3)let movies = [
//   "Interstellar",
//   "Inception",
//   "Avatar",
//   "Titanic",
//   "Joker",
//   "Gladiator",
//   "Coco",
//   "Batman"
// ];

// let prices = [25, 20, 30, 15, 18, 22, 12, 28];

// let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0];

// let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0];


// შეასრულეთ:
// 1. forEach()-ით გამოიტანეთ თითოეული ფილმის სახელი, ბილეთის ფასი, თავისუფალი ადგილების რაოდენობა და რეიტინგი.
// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეული ბილეთის ფასი გაზრდილი იქნება 20%-ით.
// 3. filter()-ით მიიღეთ ფილმები, რომელთა რეიტინგი 8.5-ზე მეტია.
// 4. filter()-ით მიიღეთ ფილმები, რომლებსაც 5-ზე მეტი თავისუფალი ადგილი აქვთ.
// 5. find()-ით იპოვეთ პირველი ფილმი, რომლის ფასი 20 ლარზე ნაკლებია.
// 6. findIndex()-ით იპოვეთ ფილმის ინდექსი, რომელსაც თავისუფალი ადგილები აღარ აქვს.
// 7. some()-ით შეამოწმეთ, არსებობს თუ არა ფილმი, რომლის რეიტინგი 9-ზე მეტია.
// 8. every()-ით შეამოწმეთ, ყველა ფილმის ბილეთი 10 ლარზე მეტი ღირს თუ არა.
// 9. every()-ით შეამოწმეთ, ყველა ფილმს აქვს თუ არა თავისუფალი ადგილი.

// let movies = ["Interstellar", "Inception", "Avatar", "Titanic", "Joker", "Gladiator", "Coco", "Batman"]
// let prices = [25, 20, 30, 15, 18, 22, 12, 28]
// let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0]
// let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]

// forEach((movie, index) => {
//     console.log(`Movie: ${movie}, Price: ${prices[index]}, Available Seats: ${availableSeats[index]}, Rating: ${ratings[index]}`)
// })
// let iP = prices.map(price => price * 1.2)
// let hR = movies.filter((movie, index) => ratings[index] > 8.5)
// let hS = movies.filter((movie, index) => availableSeats[index] > 5) 
// let fM = movies.find((movie, index) => prices[index] < 20)
// let oI = movies.findIndex((movie, index) => availableSeats[index] === 0)
// let hl = ratings.some(rating => rating > 9)
// let aP = prices.every(price => price > 10)
// let aS = availableSeats.every(seat => seat > 0)
// console.log(iP)
// console.log(hR)
// console.log(hS)
// console.log(fM)
// console.log(oI)
// console.log(hl)
// console.log(aP)
// console.log(aS)

// 4)let teams = [
//   "Real Madrid",
//   "Barcelona",
//   "Manchester City",
//   "Liverpool",
//   "Arsenal",
//   "Bayern",
//   "PSG",
//   "Inter"
// ];

// let points = [75, 68, 82, 70, 65, 77, 60, 73];

// let goals = [60, 55, 72, 58, 49, 63, 52, 57];

// let wins = [24, 21, 26, 22, 20, 23, 18, 22];


// შეასრულეთ:
// 1. forEach()-ით გამოიტანეთ თითოეული გუნდის სახელი, ქულები, გატანილი გოლები და მოგებების რაოდენობა.
// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეულ გუნდს დაემატება 3 ბონუს ქულა.
// 3. filter()-ით მიიღეთ გუნდები, რომლებსაც 70-ზე მეტი ქულა აქვთ.
// 4. filter()-ით მიიღეთ გუნდები, რომლებმაც 60-ზე მეტი გოლი გაიტანეს.
// 5. find()-ით იპოვეთ პირველი გუნდი, რომელსაც 75-ზე მეტი ქულა აქვს.
// 6. findIndex()-ით იპოვეთ გუნდის ინდექსი, რომელსაც ყველაზე ნაკლები ქულა აქვს (გამოიყენეთ კონკრეტული მინიმალური მნიშვნელობა მოცემული სიიდან).
// 7. some()-ით შეამოწმეთ, არსებობს თუ არა გუნდი, რომელსაც 25-ზე მეტი მოგება აქვს.
// 8. every()-ით შეამოწმეთ, ყველა გუნდს აქვს თუ არა 50-ზე მეტი გატანილი გოლი.
// 9. every()-ით შეამოწმეთ, ყველა გუნდს აქვს თუ არა მინიმუმ 18 მოგება.

// let teams = ["Real Madrid", "Barcelona", "Manchester City", "Liverpool", "Arsenal", "Bayern", "PSG", "Inter"]
// let points = [75, 68, 82, 70, 65, 77, 60, 73]
// let goals = [60, 55, 72, 58, 49, 63, 52, 57]
// let wins = [24, 21, 26, 22, 20, 23, 18, 22]
// forEach((team, index) => {
//     console.log(`Team: ${team}, Points: ${points[index]}, Goals: ${goals[index]}, Wins: ${wins[index]}`)
// })
// let bP = points.map(point => point + 3)
// let hP = teams.filter((team, index) => points[index] > 70)
// let hG = teams.filter((team, index) => goals[index] > 60)
// let fT = teams.find((team, index) => points[index] > 75)
// let lI = points.findIndex(point => point === Math.min(...points))
// let hW = wins.some(win => win > 25)
// let aG = goals.every(goal => goal > 50)
// let aW = wins.every(win => win >= 18)
// console.log(bP)
// console.log(hP)
// console.log(hG)
// console.log(fT)
// console.log(lI)
// console.log(hW)
// console.log(aG)
// console.log(aW)

// 5)let games = [
//   "Minecraft",
//   "GTA V",
//   "Fortnite",
//   "FIFA",
//   "Valorant",
//   "Roblox",
//   "Cyberpunk",
//   "The Witcher"
// ];

// let prices = [30, 40, 0, 50, 0, 0, 60, 45];

// let ratings = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3];

// let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750];


// შეასრულეთ:
// 1. forEach()-ით გამოიტანეთ ყველა თამაშის ინფორმაცია.
// 2. map()-ით შექმენით ახალი მასივი, სადაც თითოეული თამაშის რეიტინგი გაზრდილი იქნება 0.5-ით.
// 3. filter()-ით მიიღეთ თამაშები, რომელთა რეიტინგი 8.5-ზე მეტია.
// 4. filter()-ით მიიღეთ უფასო თამაშები.
// 5. filter()-ით მიიღეთ თამაშები, რომელთა ჩამოტვირთვების რაოდენობა 1000-ზე მეტია.
// 6. find()-ით იპოვეთ პირველი თამაში, რომლის რეიტინგი 9-ზე მეტია.
// 7. findIndex()-ით იპოვეთ პირველი თამაშის ინდექსი, რომლის ფასიც 0-ის ტოლია.
// 8. some()-ით შეამოწმეთ, არსებობს თუ არა თამაში, რომლის ჩამოტვირთვების რაოდენობა 2500-ზე მეტია.
// 9. every()-ით შეამოწმეთ, ყველა თამაშის რეიტინგი 7-ზე მეტია თუ არა.
// 10. every()-ით შეამოწმეთ, ყველა თამაშის ჩამოტვირთვების რაოდენობა 500-ზე მეტია თუ არა.

// let games = ["Minecraft", "GTA V", "Fortnite", "FIFA", "Valorant", "Roblox", "Cyberpunk", "The Witcher"]
// let prices = [30, 40, 0, 50, 0, 0, 60, 45]
// let ratings = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]
// let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]

// forEach((game, index) => {
//     console.log(`Game: ${game}, Price: ${prices[index]}, Rating: ${ratings[index]}, Downloads: ${downloads[index]}`)
// })
// let iR = ratings.map(rating => rating + 0.5)
// let hR = games.filter((game, index) => ratings[index] > 8.5)
// let fG = games.filter((game, index) => prices[index] === 0)
// let hD = games.filter((game, index) => downloads[index] > 1000)
// let fd = games.find((game, index) => ratings[index] > 9)
// let fI = games.findIndex((game, index) => prices[index] === 0)
// let hD2 = downloads.some(download => download > 2500)
// let aR = ratings.every(rating => rating > 7)
// let aD = downloads.every(download => download > 500)
// console.log(iR)
// console.log(hR)
// console.log(fG)
// console.log(hD)
// console.log(fd)
// console.log(fI)
// console.log(hD2)
// console.log(aR)
// console.log(aD)    
