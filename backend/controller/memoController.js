var dbconfig = require("../utils/dbconfig");

// 添加备忘录
const addMemo = (req, res) => {
    const { content } = req.body;
    if (!content) {
        return res.send({ code: 400, msg: '备忘录内容不能为空' });
    }
    
    var sql = "INSERT INTO t_memo (content, update_time) VALUES (?, NOW())";
    var sqlArr = [content];

    dbconfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("备忘录添加失败:", err);
            res.send({ code: 500, msg: '添加失败', err: err });
        } else {
            res.send({ code: 200, msg: '添加成功', data: data });
        }
    });
}

// 获取备忘录列表
const getMemos = (req, res) => {
    var sql = "SELECT * FROM t_memo ORDER BY id DESC"; // 按ID倒序，最新的在前
    dbconfig.sqlConnect(sql, [], (err, data) => {
        if (err) {
            console.log("获取备忘录失败:", err);
            res.send({ code: 500, msg: '获取失败', err: err });
        } else {
            res.send({ code: 200, msg: '获取成功', data: data });
        }
    });
}
const deleteMemo = (req, res) => {
    const id = req.query.id;
    var sql = "DELETE FROM t_memo WHERE id = ?";
    dbconfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            res.send({ code: 500, msg: '删除失败', err: err });
        } else {
            res.send({ code: 200, msg: '删除成功' });
        }
    });
}
module.exports = {
    addMemo,
    getMemos,
    deleteMemo
}