var dbConfig = require('../utils/dbconfig');

// 添加电影
const addMovie = (req, res) => {
    const { title, pic, director, year, rating, summary } = req.body;
    if (!title) {
        return res.send({ code: 400, msg: '电影名称不能为空' });
    }
    
    var sql = "INSERT INTO t_movie (title, pic, director, year, rating, summary, update_time) VALUES (?, ?, ?, ?, ?, ?, NOW())";
    var sqlArr = [title, pic, director, year, rating, summary];

    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("添加电影失败:", err);
            res.send({ code: 500, msg: '添加失败', err: err });
        } else {
            res.send({ code: 200, msg: '电影添加成功' });
        }
    });
}

// 获取电影列表
const getMovies = (req, res) => {
    var sql = "SELECT * FROM t_movie ORDER BY id DESC";
    dbConfig.sqlConnect(sql, [], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '获取电影失败', err: err });
        } else {
            res.send({ code: 200, msg: '获取成功', data: data });
        }
    });
}

// 删除电影
const deleteMovie = (req, res) => {
    const id = req.query.id;
    var sql = "DELETE FROM t_movie WHERE id = ?";
    dbConfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '删除失败', err: err });
        } else {
            res.send({ code: 200, msg: '删除成功' });
        }
    });
}

module.exports = { addMovie, getMovies, deleteMovie }