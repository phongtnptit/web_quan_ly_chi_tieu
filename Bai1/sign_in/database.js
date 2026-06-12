const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "23092007",
    database: "quanlychitieu"
});

db.connect((err) => {
    if (err) {
        console.log("Lỗi kết nối:", err);
        return;
    }

    console.log("Kết nối MySQL thành công");
});

module.exports = db;