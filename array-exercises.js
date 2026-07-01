// Camelize
function camelize(str) {
  return str
    .split("-")
    .map((item, index) =>
      index > 0 ? item.slice(0, 1).toUpperCase() + item.slice(1) : item,
    )
    .join("");
}
// Filter range in place
// function filterRangeInPlace(arr, a, b) {
//   for (let i = arr.length - 1; i >= 0; i--) {
//     let condition = arr[i] >= a && arr[i] <= b;
//     if (!condition) {
//       arr.splice(i, 1);
//     }
//   }
// }
// let arr = [5, 3, 8, 1];
// console.log(filterRangeInPlace(arr, 1, 4));

// Sort in decreasing order
// function sortDecreasingly(arr) {
//   arr.sort((a, b) => b - a);
// }

// Copy and sort array
// function copySorted(arr) {
//   return arr.slice().sort();
// }
// let arr = ["HTML", "JavaScript", "CSS"];

// let sorted = copySorted(arr);

// console.log(sorted); // CSS, HTML, JavaScript
// console.log(arr);

// Shuffle an array
// function shuffle(arr) {
//   let copiedArray = arr.slice();
//   let shuffledArray = [];

//   while (copiedArray.length > 0) {
//     let randomIndex = Math.floor(Math.random() * copiedArray.length);
//     shuffledArray.push(copiedArray[randomIndex]);
//     copiedArray.splice(randomIndex, 1);
//   }
//   return shuffledArray;
// }
// let arr = [1, 3, 9, 2, 7];

// OPTION 2 - Fisher-Yates shuffle
// function shuffle(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i

//     // swap elements array[i] and array[j]
//     // we use "destructuring assignment" syntax to achieve that
//     // you'll find more details about that syntax in later chapters
//     // same can be written as:
//     // let t = array[i]; array[i] = array[j]; array[j] = t
//     [array[i], array[j]] = [array[j], array[i]];
//   }
// }

// Filter unique array members
// function unique(arr) {
//   return arr.filter(
//     (item, currentIndex, arr) => arr.indexOf(item) === currentIndex,
//   );
//   //if indexOf(item) !== currentIndex, then then item isn't single since indexOf returns first index of value
// }
// Option 2
// function filterUnique(arr) {
//     let filteredArray = [];
//     let i = arr.length - 1;
//     while (i >= 0) {
//         if (!filteredArray.includes(arr[i])) {
//             filteredArray.push(arr[i]);
//         }
//         i--;
//     }
//     return filteredArray;
// }
