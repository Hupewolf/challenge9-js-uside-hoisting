// var x = 5;
// console.log(x + y);
// var y = 10;

// foo();
// function foo() {
//     console.log("Hello");
// }

// function foo() {
//     if (true) {
//         var x = 5;
//     }
//     console.log(x);
// }
// foo();

// function foo() {
//     if (true) {
//         let x = 5;
//         const y = 10;
//     }
//     console.log(x);
//     console.log(y);
// }
// foo();

// function foo() {
//     if (true) {
//         function bar() {
//             console.log("Hello");
//         }
//         bar();
//     }
//     bar();
// }
// foo();

// function foo() {
//     if (true) {
//         let bar = function () {
//             console.log("Hello");
//         };
//         bar();
//     }
//     bar();
// }
// foo();

//  Dùng từ khóa var
// for (var i = 0; i < 5; i++) {
//     console.log(i);
// }
// console.log("i =", i);


//  Dùng từ khóa let
// for (let j = 0; j < 5; j++) {
//     console.log(j);
// }
// console.log("j =", j);

import {tong, hieu, tich, thuong} from "./math.js";

console.log(tong(2, 3));
console.log(hieu(5, 2)); 
console.log(tich(2, 3));
console.log(thuong(6, 2));

// const dataJSON = `{
//     "name": "Lê Văn A",
//     "age": 20,
//     "email": "levana@gmail.com",
//     "address": {
//         "street": "Số 123, đường ABC",
//         "city": "Hà Nội",
//         "country": "Việt Nam"
//     }
// }`;

// const test = JSON.parse(dataJSON);

// console.log(test.name);
// console.log(test.email);
// console.log(test.address.city);

// const dataJSON = `
//     [
//         {
//             "name": "Lê Văn A",
//             "age": 30,
//             "skills": ["JavaScript", "HTML", "CSS"]
//         },
//         {
//             "name": "Nguyễn Thị B",
//             "age": 25,
//             "skills": ["Python", "Java", "C++"]
//         },
//         {
//             "name": "Đỗ Văn C",
//             "age": 35,
//             "skills": ["Ruby", "PHP", "SQL"]
//         }
//     ]
// `;

// const test = JSON.parse(dataJSON);
// const names = test.map(person => person.name);
// console.log(names);

// const ordersJSON = `
//     [
//         {
//             "id": 1,
//             "items": [
//                 {
//                     "productId": 1,
//                     "quantity": 2
//                 },
//                 {
//                     "productId": 2,
//                     "quantity": 1
//                 }
//             ]
//         },
//         {
//             "id": 2,
//             "items": [
//                 {
//                     "productId": 3,
//                     "quantity": 3
//                 }
//             ]
//         }
//     ]
// `;

// const productsJSON = `
//     [
//         {
//             "id": 1,
//             "name": "iPhone 12",
//             "price": 1200
//         },
//         {
//             "id": 2,
//             "name": "Samsung Galaxy S21",
//             "price": 1000
//         },
//         {
//             "id": 3,
//             "name": "Google Pixel 5",
//             "price": 900
//         }
//     ]
// `;

// function calculateOrderTotal(orderId) {
//     const orders = JSON.parse(ordersJSON);
//     const products = JSON.parse(productsJSON);
//     const order = orders.find(or => or.id === orderId);
//     if (!order) {
//         return "Không tìm thấy đơn hàng.";
//     }
//     let total = 0;
//     for (const item of order.items) {
//         const product = products.find(pro => pro.id === item.productId);
//         if (product) {
//             total += product.price * item.quantity;
//         }
//     }
//     return total;
// }

// console.log(calculateOrderTotal(1));
// console.log(calculateOrderTotal(2));
// console.log(calculateOrderTotal(3));

// let productsJSON = `
//     [
//         {
//             "id": 1,
//             "name": "iPhone 12",
//             "price": 1200
//         },
//         {
//             "id": 2,
//             "name": "Samsung Galaxy S21",
//             "price": 1000
//         },
//         {
//             "id": 3,
//             "name": "Google Pixel 5",
//             "price": 900
//         }
//     ]
// `;

// function deleteProduct(id) {
//     let products = JSON.parse(productsJSON);
//     products = products.filter(product => product.id !== id);
//     productsJSON = JSON.stringify(products);
//     return products;
// }

// console.log(deleteProduct(2));

const productsJSON = `
    [
        {
            "id": 1,
            "name": "iPhone 12",
            "quantity": 10
        },
        {
            "id": 2,
            "name": "Samsung Galaxy S21",
            "quantity": 5
        },
        {
            "id": 3,
            "name": "Google Pixel 5",
            "quantity": 8
        }
    ]
`;

function calculateTotalQuantity() {
    const products = JSON.parse(productsJSON);
    let total = 0;
    for (const product of products) {
        total += product.quantity;
    }
    return total;
}

console.log(calculateTotalQuantity())