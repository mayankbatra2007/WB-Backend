const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host:'localhost',
  user:  'root',
  database: 'delta',
  password: 'Root'
});

try{
    connection.query("SHOW TABLES", (err, result) => {
    if(err) throw err;
    console.log(result);
    });
} catch(err){
  console.log(err);
}
// Run mysql in CLI -> & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
connection.end();
let createRandomUser = () =>  {
  return {
    userId: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    password: faker.internet.password(),
    birthdate: faker.date.birthdate(),
    registeredAt: faker.date.past(),
  };
}

// console.log(createRandomUser());

