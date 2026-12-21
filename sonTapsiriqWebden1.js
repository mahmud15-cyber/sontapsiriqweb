const ad = "Aysel Məmmədova";
let qrup = "IT-201";
let quizBali = 85;
let midtermBali = 78;
let finalBali = 92;
let eyaniOxuyur = true;
const ortalama = (quizBali + midtermBali + finalBali) / 3;
console.log(`Ad: ${ad}`);
console.log(`Qrup: ${qrup}`);
console.log(`Quiz balı: ${quizBali}`);
console.log(`Midterm balı: ${midtermBali}`);
console.log(`Final balı: ${finalBali}`);
console.log(`Əyani oxuyur: ${eyaniOxuyur ? "Bəli" : "Xeyr"}`);
console.log(`Ortalama bal: ${ortalama.toFixed(2)}`); // 85.00