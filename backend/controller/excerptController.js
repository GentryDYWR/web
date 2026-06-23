var dbconfig = require("../utils/dbconfig");

// 添加摘抄
const addExcerpt = (req, res) => {
    const { content, author, source } = req.body;
    if (!content) {
        return res.send({ code: 400, msg: '摘抄内容不能为空' });
    }
    
    var sql = "INSERT INTO t_excerpt (content, author, source, update_time) VALUES (?, ?, ?, NOW())";
    var sqlArr = [content, author, source];

    dbconfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("摘抄添加失败:", err);
            res.send({ code: 500, msg: '添加失败', err: err });
        } else {
            res.send({ code: 200, msg: '添加成功', data: data });
        }
    });
}

// 获取摘抄列表
const getExcerpts = (req, res) => {
    var sql = "SELECT * FROM t_excerpt ORDER BY id DESC";
    dbconfig.sqlConnect(sql, [], (err, data) => {
        if (err) {
            console.log("获取摘抄失败:", err);
            res.send({ code: 500, msg: '获取失败', err: err });
        } else {
            res.send({ code: 200, msg: '获取成功', data: data });
        }
    });
}
const deleteExcerpt = (req, res) => {
    const id = req.query.id;
    var sql = "DELETE FROM t_excerpt WHERE id = ?";
    dbconfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '删除失败', err: err });
        } else {
            res.send({ code: 200, msg: '删除成功' });
        }
    });
}

module.exports = {
    addExcerpt,
    getExcerpts,
    deleteExcerpt
}