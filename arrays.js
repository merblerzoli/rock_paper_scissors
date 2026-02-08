// function sumOfTripledEvens(array) {
//   let sum = 0;
//   for (let i = 0; i < array.length; i++) {
//     // Step 1: If the element is an even number
//     if (array[i] % 2 === 0) {
//       // Step 2: Multiply this number by three
//       const tripleEvenNumber = array[i] * 3;

//       // Step 3: Add the new number to the total
//       sum += tripleEvenNumber;
//     }
//   }
//   return sum;
// }
// const array = [1, 2, 3, 4, 5];
// console.log(sumOfTripledEvens(array));


// function sumOfTripledEvens2(array){
//     return array
//     .filter((num) => num  % 2 == 0)
//     .map((num) => num * 3)
//     .reduce((acc, curr) => acc + curr) 
// }
// console.log(sumOfTripledEvens2(array));


// function camelize(str){
//     return str
//     .split("-")
//     .map(
//          (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
    
//     )
//     .join('');
// }

// const str = "background-color";
// console.log(camelize(str));
// let arr = [5, 3, 8, 1];
// let a = 1;
// let b = 4;
// function filterRange (arr, a, b)
// {
//     return arr
//     .filter((arr) => arr >= a)
//     .filter((arr) => arr <= b)

// }   

// console.log(filterRange(arr, a ,b));


// function filterRange(arr, a, b) {
//   // added brackets around the expression for better readability
//   return arr.filter(item => (a <= item && item <= b));
// }

// let arr = [5, 3, 8, 1];

// let filtered = filterRange(arr, 1, 4);

// console.log( filtered ); // 3,1 (matching values)

// console.log(arr); // 5,3,8,1 (not modified)

// let arr = [5, 3, 8, 1];


// function filterRangeInPlace(arr, a ,b)
// {
//     return arr
//         .filter((arr) => arr >= a && arr <= b)


// }
// let filtered = filterRangeInPlace(arr, 1, 4)
// console.log(filtered);

// let arr = [5, 2, 1, -10, 8];

// arr.sort().reverse();

// console.log(arr);

// let arr = [5, 2, 1, -10, 8];

// arr.sort((a, b) => b - a);

// console.log( arr );

// let arr = ["HTML", "JavaScript", "CSS"];

// function copySorted(arr){
//     return arr.slice().sort();
// }

// let sorted = copySorted(arr);

// console.log(arr);
// console.log(sorted);
let arr = [1, 2, 3]
function kevert(arr){
    for (let i = arr.length - 1; i > 0; i--){
        let j = Math.floor(Math.random() * (i + 1));


        [arr[i], arr[j]] = [arr[j], arr[i]];
    }


}
kevert(arr)
console.log((arr));
kevert(arr)
console.log((arr));
kevert(arr)
console.log((arr));