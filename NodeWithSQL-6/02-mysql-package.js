// MySQL Package
// Node.js needs a package to communicate with MySQL.

// We will use mysql2.

// npm install mysql2

// What does mysql2 do?
// It allows Node.js to:
// - Connect to MySQL.
// - Execute SQL queries.
// - Insert data.
// - Read data.
// - Update records.
// - Delete records.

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

// Property	Meaning
// host	Where MySQL is running
// user	MySQL username
// database	Database we want to use
// password	MySQL password
// createConnection()	Creates a connection to MySQL