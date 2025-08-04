let sum = 0;
let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let i;
for (let value of array) {
    if (value % 2 === 0) {
        sum += value;
    }
}
console.log(sum);