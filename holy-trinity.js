const users = require("./users.js");



const filterUsers = users.filter(user => !(user.id % 2));

const idEqualsIndex = filterUsers.map((user, index) => ({
    ...user,
    id: index

}));


const newObject = idEqualsIndex.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
}, {});

console.log(filterUsers)

console.log(newObject)
