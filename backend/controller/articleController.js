// 引入你封装好的数据库连接工具
var dbConfig = require('../utils/dbconfig'); 

// 获取所有文章列表
const getArticles = (req, res) => {
    // 编写 SQL 语句：查询 t_article 表的所有数据，并按 id 倒序排列 (最新的在最前面)
    var sql = "SELECT * FROM t_article ORDER BY id DESC";
    var sqlArr = [];
    
    // ✨ 关键修复：改为了 dbConfig.sqlConnect
    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("获取文章列表失败:", err);
            res.send({
                'code': 400,
                'msg': '获取文章失败',
                'err': err
            });
        } else {
            res.send({
                'code': 200,
                'msg': '获取文章成功',
                'data': data // 把查到的文章数组发给前端
            });
        }
    });
}
const addArticle = (req, res) => {
    // 从前端传来的请求体中解构出数据 (摘要contentSummary我们先在后端接一下，但存库时只存content)
    const { title, categoryId, content } = req.body;
    
    // ✨ 修正SQL：去掉了summary字段，仅存入title, content, category_id，时间交给数据库自动处理或留空
    var sql = "INSERT INTO t_article (title, content, category_id, update_time) VALUES (?, ?, ?, NOW())";

    // 对应上面的三个问号：标题、正文、分类编号
    var sqlArr = [title, content, categoryId];

    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("文章发布失败:", err);
            res.send({ 'code': 400, 'msg': '发布失败', 'err': err });
        } else {
            res.send({ 'code': 200, 'msg': '发布成功', 'data': data });
        }
    });
}
// 删除随笔(文章)
const deleteArticle = (req, res) => {
    const id = req.query.id;
    var sql = "DELETE FROM t_article WHERE id = ?";
    dbConfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            console.log("删除文章失败:", err);
            res.send({ code: 500, msg: '删除失败', err: err });
        } else {
            res.send({ code: 200, msg: '删除成功' });
        }
    });
}

// 根据ID获取单篇随笔详情 (用于编辑时的数据回显)
const getArticleById = (req, res) => {
    const id = req.query.id;
    var sql = "SELECT * FROM t_article WHERE id = ?";
    dbConfig.sqlConnect(sql, [id], (err, data) => {
        if (err) {
            console.log("查询单篇文章失败:", err);
            res.send({ code: 500, msg: '获取失败', err: err });
        } else {
            // 注意：因为是查单条，为了前端方便，我们直接返回数组的第0项
            res.send({ code: 200, msg: '获取成功', data: data[0] });
        }
    });
}

// 更新随笔(文章)
const updateArticle = (req, res) => {
    const { id, title, categoryId, content } = req.body;
    var sql = "UPDATE t_article SET title=?, content=?, category_id=?, update_time=NOW() WHERE id=?";
    var sqlArr = [title, content, categoryId, id];

    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
        if (err) {
            console.log("文章更新失败:", err);
            res.send({ code: 500, msg: '更新失败', err: err });
        } else {
            res.send({ code: 200, msg: '更新成功' });
        }
    });
}

// 修改 module.exports，把这三个新方法导出去
module.exports = {
    getArticles,
    addArticle,
    deleteArticle,
    getArticleById,
    updateArticle
}