 let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function checkElementType(arr, element) {
//     if (arr.includes(element)) {
//         console.log(`true`);
//     }else{
//         console.log(`false`);
//     }
// }
// checkElementType(arr, 5);
// checkElementType(arr, 11);
// checkElementType(arr, 1);
// checkElementType(arr, 10);
// checkElementType(arr, 0);

const checkElementType = (arr, element) => {
    if (arr.includes(element)) {
        console.log(`true`);
    }else{
        console.log(`false`);
    }
}
checkElementType(arr, 5);
checkElementType(arr, 11);
checkElementType(arr, 1);
checkElementType(arr, 10);
checkElementType(arr, 0);
