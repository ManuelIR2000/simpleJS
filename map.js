const numbers = [1, 4, 9];

function map(arr, callback) {
    let newArr = [];

    for (let i = 0; i < arr.length; i++) {
        newArr.push(callback(arr[i]));
    }
    return newArr;
}

console.log(map(numbers, num => Math.sqrt(num)));
