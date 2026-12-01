// 1)let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]
// 1. filter-ით შექმენი ახალი მასივი, რომელშიც მხოლოდ 30-ზე მეტი რიცხვები იქნება.
// 2. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
// 3. forEach-ით დაბეჭდე ყველა რიცხვი და მიუწერე "Even" ან "Odd".
// 4. findIndex-ით იპოვე რიცხვის 67 ინდექსი.
// let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]
// let newNum = numbers.filter(num => num > 30)
// let muNumbers = newNum.map(num => num * 3)
// let index = numbers.findIndex(num => num === 67)
// console.log(newNum)
// console.log(muNumbers)
// console.log(index)


// 2)let prices = [120, 450, 80, 900, 250, 1500, 60, 700]
// 1. filter-ით მიიღე მხოლოდ ის ფასები, რომლებიც 200-ზე მეტია.
// 2. map-ით თითოეულ ფასს დაუმატე 50.
// 3. forEach-ით დაბეჭდე ყველა ფასი და მიუწერე "Expensive", თუ ფასი 500-ზე მეტია, სხვა შემთხვევაში "Cheap".
// 4. findIndex-ით იპოვე 900-ის ინდექსი.
// let prices = [120, 450, 80, 900, 250, 1500, 60, 700]
// let newPrices = prices.filter(price => price > 200)
// let muPrices = newPrices.map(price => price + 50)
// let index = prices.findIndex(price => price === 900)
// console.log(newPrices)
// console.log(muPrices)
// console.log(index)

// 3)let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]
// 1. filter-ით შექმენი ახალი მასივი, რომელშიც იქნება მხოლოდ 60-ზე მეტი ქულები.
// 2. map-ით ყველა ქულას დაუმატე 10.
// 3. forEach-ით დაბეჭდე თითოეული ქულა და მიუწერე "Passed" ან "Failed" (50 არის გამსვლელი ქულა).
// 4. findIndex-ით იპოვე პირველი ქულის ინდექსი, რომელიც 100-ის ტოლია.
// let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]
// let newScores = scores.filter(score => score > 60)
// let muScores = newScores.map(score => score + 10)
// let index = scores.findIndex(score => score === 100)
// console.log(newScores)
// console.log(muScores)
// console.log(index)


// 4)let numbers = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]
// 1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 5-ზე უნაშთოდ იყოფა.
// 2. map-ით მიღებული რიცხვები აიყვანე კვადრატში.
// 3. forEach-ით დაბეჭდე ყველა საწყისი რიცხვის სამმაგი მნიშვნელობა.
// 4. findIndex-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 20-ზე მეტია.
// let numbers = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]
// let newNumbers = numbers.filter(num => num % 5 === 0)
// let muNumbers = newNumbers.map(num => num ** 2)
// let index = numbers.findIndex(num => num > 20)
// console.log(newNumbers)
// console.log(muNumbers)
// console.log(index)


// 5)let names = [
//   "Giorgi",
//   "Ana",
//   "Nika",
//   "Alexander",
//   "Mariam",
//   "Luka",
//   "Gabrieli"
// ]
// 1. filter-ით მიიღე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
// 2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
// 3. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიმბოლოების რაოდენობა.
// 4. findIndex-ით იპოვე "Mariam"-ის ინდექსი.
// let names = ["Giorgi", "Ana", "Nika", "Alexander", "Mariam", "Luka", "Gabrieli"]
// let newNames = names.filter(name => name.length > 5)
// let muNames = newNames.map(name => name.toUpperCase())
// muNames.forEach(name => console.log(`${name} - ${name.length}`))
// const index = names.findIndex(name => name === "Mariam")
// console.log(newNames)
// console.log(muNames)
// console.log(index)

// 6)let numbers = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]
// 1. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
// 2. map-ით თითოეული რიცხვი გაამრავლე 2-ზე.
// 3. filter-ით მიღებული ახალი მასივიდან დატოვე მხოლოდ ის რიცხვები, რომლებიც 100-ზე მეტია.
// 4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 70-ზე მეტია.
// let numbers = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]
// let eNumbers = numbers.filter(num => num % 2 === 0)
// let mNumbers = eNumbers.map(num => num * 2)
// let fNumbers = mNumbers.filter(num => num > 100)
// fNumbers.forEach(num => console.log(num))
// const index = numbers.findIndex(num => num > 70)
// console.log(index)
// console.log(eNumbers)
// console.log(mNumbers)
// console.log(fNumbers)


// 7)let numbers = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]
// 1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 3-ზე ან 5-ზე იყოფა.
// 2. მიღებული მასივის გამოყენებით map-ით თითოეული რიცხვი გაამრავლე 4-ზე.
// 3. მიღებული მასივიდან კიდევ ერთხელ filter-ით დატოვე მხოლოდ 100-ზე მეტი რიცხვები.
// 4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.
// let numbers = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]
// let newNumbers = numbers.filter(num => num % 3 === 0 || num % 5 === 0)
// let muNumbers = newNumbers.map(num => num * 4)
// let fNumbers = muNumbers.filter(num => num > 100)
// fNumbers.forEach(num => console.log(num))
// const index = numbers.findIndex(num => num > 100)
// console.log(index)
// console.log(newNumbers)
// console.log(muNumbers)
// console.log(fNumbers)


// 8)let names = [
//   "Giorgi", "Ana", "Alexander", "Nika",
//   "Mariam", "Luka", "Gabrieli", "Dato",
//   "Sandro", "Elene"
// ]
// 1. filter-ით დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
// 2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
// 3. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის სახელები, რომლებიც ასო "A"-ზე იწყება.
// 4. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიგრძე.
// 5. findIndex-ით საწყის მასივში იპოვე პირველი სახელი, რომლის სიგრძეც 4-ზე ნაკლებია.
// let names = ["Giorgi", "Ana", "Alexander", "Nika", "Mariam", "Luka", "Gabrieli", "Dato", "Sandro", "Elene"]
// let newNames = names.filter(name => name.length > 5)
// let muNames = newNames.map(name => name.toUpperCase())
// let fNames = muNames.filter(name => name.startsWith("A"))
// const index = names.findIndex(name => name.length < 4)
// fNames.forEach(name => console.log(`${name} - ${name.length}`))
// console.log(index)
// console.log(newNames)
// console.log(muNames)
// console.log(fNames)

// 9)let firstGroup = [12, 45, 67, 80, 23]
// let secondGroup = [90, 34, 56, 100, 15]
// 1. ორივე მასივი გააერთიანე concat() მეთოდით.
// 2. filter-ით დატოვე მხოლოდ 40-ზე მეტი რიცხვები.
// 3. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
// 4. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 150-ზე ნაკლებია.
// 5. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 6. findIndex-ით იპოვე გაერთიანებულ საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 50-ზე მეტია.
// let firstGroup = [12, 45, 67, 80, 23]
// let secondGroup = [90, 34, 56, 100, 15]
// let combined = firstGroup.concat(secondGroup)
// let newNumbers = combined.filter(num => num > 40)
// let muNumbers = newNumbers.map(num => num * 3)
// let fNumbers = muNumbers.filter(num => num < 150)
// fNumbers.forEach(num => console.log(num))
// const index = combined.findIndex(num => num > 50)
// console.log(index)
// console.log(combined)
// console.log(newNumbers)
// console.log(muNumbers)
// console.log(fNumbers)


// 10)let numbers = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]
// შეასრულე შემდეგი მოქმედებები ზუსტად მოცემული თანმიმდევრობით:
// 1. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 2-ზე ან 3-ზე იყოფა.
// 2. map-ით თითოეული რიცხვი აიყვანე კვადრატში.
// 3. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 1000-ზე მეტია.
// 4. map-ით თითოეულ რიცხვს გამოაკელი 500.
// 5. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
// 6. forEach-ით დაბეჭდე ყველა საბოლოო რიცხვი.
// 7.findIndex-ით საწყის მასივში იპოვე პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.
// let numbers = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]
// let newNumbers = numbers.filter(num => num % 2 === 0 || num % 3 === 0)
// let muNumbers = newNumbers.map(num => num ** 2)
// let fNumbers = muNumbers.filter(num => num > 1000)
// const sNumbers = fNumbers.map(num => num - 500)
// const evenNumbers = sNumbers.filter(num => num % 2 === 0)
// evenNumbers.forEach(num => console.log(num))
// const index = numbers.findIndex(num => num > 100)
// console.log(index)
// console.log(newNumbers)
// console.log(muNumbers)
// console.log(fNumbers)
// console.log(sNumbers)
// console.log(evenNumbers)

// 11)et numbers = [12, 25, 8, 40, 15, 30]
// reduce()-ის გამოყენებით გამოთვალე მასივში არსებული ყველა რიცხვის ჯამი.
// let numbers = [12, 25, 8, 40, 15, 30]
// let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
// console.log(sum)

// 12)let numbers = [12, 7, 25, 40, 33, 18, 9, 50]
// reduce()-ის გამოყენებით გამოთვალე მხოლოდ ლუწი რიცხვების ჯამი.
// let numbers = [12, 7, 25, 40, 33, 18, 9, 50]
// let evenSum = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue % 2 === 0){
//         return accumulator + currentValue
//     }
//     return accumulator
// }, 0)
// console.log(evenSum)

// 13)let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]
// reduce()-ის გამოყენებით გამოთვალე ყველა სახელის სიმბოლოების რაოდენობის ჯამი.
// let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]
// let totalLength = names.reduce((accumulator, currentValue) => accumulator + currentValue.length, 0)
// console.log(totalLength)

// 14)let numbers = [15, -8, 23, -12, 40, -5, 30, -20]
// reduce()-ით გამოთვალე:
// - დადებითი რიცხვების ჯამი.
// - უარყოფითი რიცხვების ჯამი.
// let numbers = [15, -8, 23, -12, 40, -5, 30, -20]
// let positiveSum = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue > 0){
//         return accumulator + currentValue
//     }
//     return accumulator
// }, 0)

// let negativeSum = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue < 0){
//         return accumulator + currentValue
//     }
//     return accumulator
// }, 0)

// 15)let numbers = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]
// reduce()-ის გამოყენებით გამოთვალე:
// 1. ყველა რიცხვის ჯამი.
// 2. მხოლოდ ლუწი რიცხვების ჯამი.
// 3. მხოლოდ კენტი რიცხვების ჯამი.
// 4. 50-ზე მეტი რიცხვების ჯამი.
// 5. ყველა რიცხვის საშუალო არითმეტიკული.
// let numbers = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]
// let totalSum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
// let evenSum = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue % 2 === 0){
//         return accumulator + currentValue
//     }
//     return accumulator
// }, 0)
// let oddSum = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue % 2 !== 0){
//         return accumulator + currentValue
//     }
//     return accumulator
// }, 0)
// let gre = numbers.reduce((accumulator, currentValue) => {
//     if(currentValue > 50){
//         return accumulator + currentValue
//     }   
//     return accumulator
// }, 0)
// let average = totalSum / numbers.length

// console.log(totalSum)
// console.log(evenSum)
// console.log(oddSum)
// console.log(gre)
// console.log(average)
