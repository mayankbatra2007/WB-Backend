const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

app.set("view engine", 'ejs');
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta",
  password: "Root",
});

let getRandomUser = () => {
  return [
    faker.datatype.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// let q = "";

// try{
//     connection.query(q, [data], (err, result) => {
//         if(err) throw err;
//         console.log(result);
//     });
// }
// catch(err){
//     console.log(err);
// }
// connection.end();

// Home route
app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["COUNT(*)"];
      res.render("home.ejs", {count});
    });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});
// show route
app.get("/user", (req, res) => {
    let q = `SELECT * FROM user`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            res.render("showusers.ejs", { result });
        });
    }
    catch(err){
        console.log(err);
        res.send("Error");
    }
});
// Edit Route
app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            console.log(result);
            let user = result[0];
            res.render("edit.ejs", {user});
        });
    }
    catch(err){
        console.log(err);
        res.send("Som error");
    }
});
// update route
app.patch("/user/:id", (req, res) => {
    let {id} = req.params;
    let {password: formPass,username: newusername} = req.body;
    let q = `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            let user = result[0];
            if(formPass != user.password){
                res.send("wrong password");
            }
            else{
                let q2 = `UPDATE user SET username = '${newusername}' WHERE id = '${id}'`;
                connection.query(q2, (err, result) => {
                    if(err) throw err;
                    res.redirect("/user");
                });
            }
        });
    }
    catch(err){
        console.log(err);
        res.send("Som error");
    }
});
app.listen(8080, () => {
  console.log("server started");
});
