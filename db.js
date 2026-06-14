const mysql = require("mysql2")

// console.log(mysql)

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "goodly"
});

connection.connect((err) => {
    if (err) {
        console.log("Connection failed");
        console.error(err);
        return;
    }

    console.log("Connected to MySQL");
})


module.exports.database = connection;