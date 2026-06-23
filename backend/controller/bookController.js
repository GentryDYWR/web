var dbConfig = require('../utils/dbconfig');

// 添加书籍
const addBook = (req, res) => {
    const { title, pic, author, summary } = req.body;
    if (!title) {
        return res.send({ code: 400, msg: '书籍名称不能为空' });
    }
    
    var sql = "INSERT INTO t_book (title, pic, author, summary, update_time) VALUES (?, ?, ?, ?, NOW())";
    var sqlArr = [title, pic, author, summary];

    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("添加书籍失败:", err);
            res.send({ code: 500, msg: '添加失败', err: err });
        } else {
            res.send({ code: 200, msg: '书籍添加成功' });
        }
    });
}

// 获取书籍列表
const getBooks = (req, res) => {
    var sql = "SELECT * FROM t_book ORDER BY id DESC";
    dbConfig.sqlConnect(sql, [], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '获取书籍失败', err: err });
        } else {
            res.send({ code: 200, msg: '获取成功', data: data });
        }
    });
}

// 删除书籍
const deleteBook = (req, res) => {
    const id = req.query.id;
    var sql = "DELETE FROM t_book WHERE id = ?";
    dbConfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '删除失败', err: err });
        } else {
            res.send({ code: 200, msg: '删除成功' });
        }
    });
}

module.exports = { addBook, getBooks, deleteBook }