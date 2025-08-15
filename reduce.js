const animals = ["cat", "dog", "fish"];


function reducer(arr, callback, initial) {
    let counter = initial;


    for (let i = 0; i < arr.length; i++) {
         counter = callback(counter ,arr[i]);

    }
    return counter;
}

console.log(reducer(animals, (sum, word) => sum + word.length, 0));