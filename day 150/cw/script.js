
// დავალების პირობები:
let user = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 20,
    city: "Tbilisi",
    email: "goga@gmail.com",
    balance: 1500,
    isVerified: false,

    "my name": "Goga Chalauri",
    "favorite game": "Minecraft",
    "home address": "Tbilisi, Georgia",
    "phone number": "555123456"
}


// 1. გამოიტანეთ firstName და lastName dot notation-ის გამოყენებით.
console.log(user.firstName)
console.log(user.lastName)
// 2. გამოიტანეთ "my name" და "favorite game" bracket notation-ის გამოყენებით.
console.log(user["my name"])
console.log(user["favorite game"])
// 3. შეცვალეთ city მნიშვნელობა "Batumi"-თი.
user.city = "batumi"
// 4. შეცვალეთ "home address" მნიშვნელობა "Batumi, Georgia"-თი.
user["home address"] = "Batumi, Georgia"
// 5. შეცვალეთ balance მნიშვნელობა 2500-ით.
user.balance = 2500
// 6. შეცვალეთ "phone number" მნიშვნელობა "599987654"-ით.
user["phone number"] = "599987654"
// 7. დაამატეთ ახალი property country, მნიშვნელობით "Georgia".
user.country = "Georgia"
// 8. დაამატეთ რთული key "favorite movie", მნიშვნელობით "Interstellar".
user["favorite movie"] = "Interstellar"
// 9. დაამატეთ რთული key "account type", მნიშვნელობით "Premium".
user["account type"] = "Premium"
// 10. შეცვალეთ isVerified მნიშვნელობა true-ით.
user.isVerified = true
// 11. წაშალეთ age property.
delete user.age
// 12. წაშალეთ "favorite game" property.
delete user["favorite game"]
// 13. წაშალეთ "phone number" property.
delete user["phone number"]
// 14. შეცვალეთ "my name" მნიშვნელობა "Goga C."-ით.
user["my name"] = "Goga C."
// 15. საბოლოოდ გამოიტანეთ მთლიანად განახლებული user ობიექტი.
console.log(user)



// 2)შექმენით ობიექტი student, რომელსაც ექნება შემდეგი Properties:
// - name — მოსწავლის სახელი
// - age — მოსწავლის ასაკი
// - grade — მოსწავლის კლასი
// - points — მოსწავლის ქულები
// ობიექტში შექმენით შემდეგი 3 მეთოდი:

let student = {
    name: "Nika",
    surname: "Mdivani",
    grade: 11,
    points: 10,


    introduce(){
        return `my name is ${student.name} and my surname is ${student.surname}`
    },

    showGrade(){
        return `i am in ${student.grade}`
    }
}

// 1. introduce() — გამოიტანოს კონსოლში მოსწავლის სახელი და ასაკი.

console.log(student.introduce())
console.log(student.grade())
// 2. showGrade() — გამოიტანოს კონსოლში მოსწავლის კლასი.

// გამოიძახეთ ორივე მეთოდი და ნახეთ შედეგი