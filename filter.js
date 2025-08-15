
const people = [
    { name: "Rui", age: 43 },
    { name: "Pedro", age: 29 },
];


function filter1(arr, callback) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {

        if (callback(arr[i])) {
            newArr.push(arr[i])
        }
    }
    return newArr;
}

console.log(filter1(people, (person) => person.age > 40));