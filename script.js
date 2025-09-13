"use strict";

// 🔹 Şərt operatorları if, ? (15 tapşırıq)

// * 1. İstifadəçidən ədəd soruş. Əgər müsbətdirsə "Müsbət", mənfidirsə "Mənfi", 0-dırsa "Sıfır" yazdır.

// const number = Number(prompt("Bir rəqəm daxil edin:", ""));

// if (number > 0) {
//     console.log(`${number} müsbət rəqəmdir`);

// } else if (number < 0) {
//     console.log(`${number} mənfi rəqəmdir`);

// } else if (number == 0) {
//     console.log("Sıfır");

// } else {
//     console.log("Xətalı giriş etdiniz");
// }

// ============================================================================================================
// ============================================================================================================

// * 2. Yaşı soruş. Əgər >=18 → "İcazə verilir", əks halda "İcazə verilmir".

// const age = +prompt("Yaşınızı daxil ediniz:", "");

// if (age >= 18) {
//     console.log("İcazə verilir");

// } else if (age < 18 && age > 0) {
//     console.log("İcazə verilmir");

// } else {
//     console.log("Xətalı giriş etdiniz");
// }

// ============================================================================================================
// ============================================================================================================

// * 3. Sadə kalkulyator yaz: iki ədəd və əməliyyat (+, -, *, /) daxil etsin, nəticəni göstər.

// const number_1 = +prompt("Birinci rəqəmi daxil edin:", "");
// const number_2 = +prompt("İkinci rəqəmi daxil edin:", "");

// console.log(`${number_1} + ${number_2} = ${number_1 + number_2}`);
// console.log(`${number_1} - ${number_2} = ${number_1 - number_2}`);
// console.log(`${number_1} * ${number_2} = ${number_1 * number_2}`);
// console.log(`${number_1} / ${number_2} = ${number_1 / number_2}`);

// ============================================================================================================
// ============================================================================================================

// * 4. Ternary (?) operatorundan istifadə et:

// const number = +prompt("Bir rəqəm daxil edin:", "");

// const result = number % 2 == 0 ? "Cüt" : "Tək";

// console.log(result)

// ============================================================================================================
// ============================================================================================================

// * 5. Əgər ədəd cütdürsə "Cüt", yoxdursa "Tək".

// const number = +prompt("Bir rəqəm daxil edin:", "");

// if (number % 2 == 0) {
//     console.log("Cüt");

// } else {
//     console.log("Tək");
// }

// ============================================================================================================
// ============================================================================================================

// * 6. Login və şifrə soruş. Login "admin", şifrə "1234" olarsa "Xoş gəlmisiniz!", yoxdursa "Səhv!".

// const login = "admin";
// const password = "1234";

// const input_login = prompt("Login:", "");
// const input_password = prompt("Şifrə:", "");

// if (input_login != login && input_password != password) {
//     console.log("Login və şifrə səhvdir.");

// } else if (input_login != login) {
//     console.log("Login səhvdir.");

// } else if (input_password != password) {
//     console.log("Şifrə səhvdir.");

// } else {
//     console.log("Xoş gəlmisiniz!");
// }

// ============================================================================================================
// ============================================================================================================

// * 7. Ədədi soruş və 100-dən böyük olub-olmadığını yoxla.

// const number = Number(prompt("Bir sayı giriniz:", ""));

// if (number > 100) {
//     console.log(`Sayı ${number} 100-dən böyükdür`);

// } else if (number < 100) {
//     console.log(`Sayı ${number} 100-dən kiçikdir`);

// } else if (number == 100) {
//     console.log(`Sayı ${number}-dür.`);

// } else {
//     console.log("Xətalı giriş etdiniz");
// }

// ============================================================================================================
// ============================================================================================================

// * 8. Əgər sətir boşdursa "Boş" yaz, əks halda uzunluğunu göstər.

/* 
! Как работает prompt:
Если пользователь нажал "OK", то вернётся пустая строка "".
Если пользователь нажал "Отмена" или Esc, то вернётся null.
*/

// const input_field = prompt("Salam!");

// if (input_field == "" || input_field == null) {
//     console.log("Boş sətir");
// } else {
//     console.log("Sətirin uzunluğu: " + (input_field.length));
// }

// ============================================================================================================
// ============================================================================================================

// * 9. Ədədi 3-ə bölünə bilib-bilmədiyini yoxla.

// const number = +prompt("Bir sayı daxil edin: ");

// if (Number.isNaN(number)) {
//     console.log("Xətalı giriş etdiniz");
// } else if (number % 3 == 0) {
//     console.log(`${number} 3-ə bölünür.`);
// } else if (number % 3 != 0) {
//     console.log(`${number} 3-ə bölünmür.`);
// }

// ============================================================================================================
// ============================================================================================================

// * 10. Qiyməti (0–100) soruş. Əgər ≥90 → "Əla", 70–89 → "Yaxşı", 50–69 → "Kafi", <50 → "Pis".

// const grade = Number(
//   prompt("Aldığınız qiyməti daxil edin \nDiapazon: 0 - 100 olmalıdır")
// );

// if (grade > 100 || grade < 0) {
//   console.log("Xəta! Diapazon: 0 - 100 olmalıdır");
// } else if (Number.isNaN(grade)) {
//   console.log("Xəta! Rəqəm daxil etməlisiniz.");
// } else {
//   if (grade >= 90) {
//     console.log("Əla");
//   } else if (grade >= 70 && grade <= 89) {
//     console.log("Yaxşı");
//   } else if (grade >= 50 && grade <= 69) {
//     console.log("Kafi");
//   } else {
//     console.log("Pis");
//   }
// }

// ============================================================================================================
// ============================================================================================================

// * 11. Ternary ilə: əgər müsbətdirsə "+", yoxdursa "-".

// const number = +prompt("Bir rəqəm daxil ediniz: ");

// const result = number > 0 ? "+" :
//     number < 0 ? "-" :
//     "Sıfır";

// console.log(result);

// ============================================================================================================
// ============================================================================================================

// * 12. Ədədi yoxla: 10 ilə 20 arasında olmalıdır.

// const number = +prompt("Bir rəqəm daxil edin \nDiapazon: 10 - 20 olmalıdır");

// if (Number.isNaN(number)){
//     console.log("Xəta! Rəqəm daxil etməlisiniz.");

// } else {
//     if (number >= 10 && number <= 20) {
//         console.log(`${number} uyğundur.`);

//     } else {
//         console.log(`Xəta! Diapazon: 10 - 20 olmalıdır`)
//     }
// }

// ============================================================================================================
// ============================================================================================================

// * 13. Ədədi yoxla: 10 ilə 20 arasında olmamalıdır.

// const number = prompt("Bir rəqəm daxil edin \nDiapazon: 10 - 20 olmamalıdır");

// if (isNaN(number) || number == null) {
//     console.log("Xəta! Rəqəm daxil etməlisiniz.");

// } else {
//     if ((+number) < 10 || (+number) > 20) {
//         console.log(`${(+number)} uyğundur.`);

//     } else {
//         console.log(`Xəta! Diapazon: 10 - 20 olmamalıdır`);
//     }
// }

// ============================================================================================================
// ============================================================================================================

// * 14. İstifadəçidən ad soruş. Əgər "İvan"-dırsa "Salam, İvan!", əks halda "Salam, naməlum!".

// const familiar_name = "Ivan";

// const userName = prompt("İsminizi daxil ediniz");

// if (userName == null) {
//     console.log("İstifadəçi işləmi ləvğ etdi.")
// } else {

//     if ( (userName.toUpperCase()) == (familiar_name.toUpperCase()) ) {
//         console.log(`Salam, Ivan!`);
//     } else {
//         console.log("Salam, naməlum!")
//     }
// }

// ============================================================================================================
// ============================================================================================================

// * 15. Üç ədəd soruş və ən böyüyünü tap.

// let number_1 = prompt("Birinci rəqəm:");
// let number_2;
// let number_3;
// let maxNumber;

// // Birinci rəqəmi yoxlayırıq.
// if (isNaN(number_1) || number_1 == null || number_1 == "") {
//   // Birinci rəqəm yanlışdırsa, xəta.
//   console.log("Xəta! Rəqəm daxil etməlisiniz.");
// } else {
//   // Birinci rəqəm doğrudursa ikinci rəqəmi alırıq.
//   number_2 = prompt("İkinci rəqəm:");
//   // İkinci rəqəmi yoxlayırıq.
//   if (isNaN(number_2) || number_2 == null || number_2 == "") {
//     // İkinci rəqəm yanlışdırsa, xəta.
//     console.log("Xəta! Rəqəm daxil etməlisiniz.");
//   } else {
//     // İkinci rəqəm doğrudursa üçüncü rəqəmi alırıq.
//     number_3 = prompt("Üçüncü rəqəm:");
//     // Üçüncü rəqəmi yoxlayırıq.
//     if (isNaN(number_3) || number_3 == null || number_3 == "") {
//       // Üçüncü rəqəm yanlışdırsa, xəta.
//       console.log("Xəta! Rəqəm daxil etməlisiniz.");
//     } else {
//       // Üçüncü də rəqəm doğrudursa, ən böyüyünü tapırıq.
//       maxNumber = Math.max(number_1, number_2, number_3);
//       // Nəticəni console-a yazdırırıq.
//       console.log(`Ən böyük rəqəm: ${maxNumber}`);
//     }
//   }
// }
