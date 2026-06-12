const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

app.listen(3000, () => {
    console.log("Server đang chạy tại cổng 3000");
});

app.post("/sign_up", (req, res) => {

    console.log("Đã nhận request");
    console.log(req.body);

    const { username, password } = req.body;

    const sql =
        "INSERT INTO users(username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Tài khoản đã tồn tại"
            });
        }

        console.log("Insert thành công");
        console.log(result);

        res.json({
            success: true,
            message: "Đăng ký thành công"
        });
    });
});


app.post("/sign_in", (req, res) => {

    const { username, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Lỗi database"
            });
        }

        if (result.length > 0) {
            res.json({
                success: true,
                message: "Đăng nhập thành công"
            });
        } else {
            res.json({
                success: false,
                message: "Sai tài khoản hoặc mật khẩu"
            });
        }

    });

});