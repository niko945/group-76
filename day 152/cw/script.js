let products = [
    { name: "Laptop", price: 2500, category: "Electronics", brand: "Lenovo" },
    { name: "Shoes", price: 180, category: "Clothing", brand: "Nike" },
    { name: "Phone", price: 1200, category: "Electronics", brand: "Samsung" },
    { name: "T-shirt", price: 50, category: "Clothing", brand: "Adidas" },
    { name: "Watch", price: 350, category: "Accessories", brand: "Casio" }
]
// // 
// 1. for...in ციკლის გამოყენებით გამოიტანეთ ყველა პროდუქტის სახელი.
for(let i of products){
    console.log(i)
}
// 2. გამოიტანეთ თითოეული პროდუქტის სახელი, ფასი და ბრენდი.
for(let i of products){
    console.log(i.name , i.price , i.category , i.brand)
}
// 3. გამოიტანეთ მხოლოდ Electronics კატეგორიის პროდუქტები. (შეამოწმეთ თუ ობიექტშ მყოფი კატეგორია === "Electronics")
for(let i of products){
    if(i.category === "Electronics"){
        console.log(i)
    }
}

// 4. გამოთვალეთ ყველა პროდუქტის საერთო ღირებულება. (დააჯამეთ ყველა ობიექტის ფასები)
let sum = 0
for(let i of products){
    if(i.price === "number"){
        sum += i
    }
}
// 5. გამოიტანეთ პროდუქტები, რომელთა ფასი 200-ზე მეტია. 
for(let i of products){
    if(i.price === "number" && i.price > 200)
        console.log(i)
}
// 6. დაითვალეთ რამდენი პროდუქტია Clothing კატეგორიაში. (შეამოწმეთ თუ რამდენ ობიექტს აქვს category იაში Clothing
let count = 0
for(let i of products){
    if(i.category === "Clothing")
        count++
}