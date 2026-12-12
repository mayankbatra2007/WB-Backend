const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host:'localhost',
  user:  'root',
  database: 'delta',
  password: 'Root'
});
let createRandomUser = () =>  {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};
// let q = "INSERT INTO user (id, username, email, password) values (?, ?, ?, ?)";
let q = "INSERT INTO user (id, username, email, password) values ?";
// let user = ["123", "123_newuser", "absc@gmail.com", "abc"];
// let user1 = ["123b", "123_newuserb", "absc@gmail.comb", "abcb"];
// let user2 = ["123c", "123_newuserc", "absc@gmail.comc", "abcc"];
// let users = [user1, user2];
let data = [];
for(let i = 1; i <= 100; i++){
  data.push(createRandomUser());
}
try{
    connection.query(q, [data], (err, result) => {
    if(err) throw err;
    console.log(result);
    });
} catch(err){
  console.log(err);
}
// Run mysql in CLI -> & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
connection.end();


// console.log(createRandomUser());

