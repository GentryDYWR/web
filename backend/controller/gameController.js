// d:\Web\backend\controller\gameController.js

var dbConfig = require('../utils/dbconfig'); // 🚨 注意：这里解开了注释！必须确保路径正确

module.exports = {
  // 1. 获取游戏列表 (前后台共用)
  getGames: (req, res) => {
    let sql = "SELECT * FROM games ORDER BY id DESC"; // 倒序排列，最新添加的在前面
    dbConfig.sqlConnect(sql, [], (err, data) => {
      if (err) {
        return res.send({ code: 500, msg: '数据库查询失败', error: err });
      }
      res.send({ code: 200, msg: '获取成功', data: data });
    });
  },

  // 2. 新增游戏
  addGame: (req, res) => {
    let { name, type, color } = req.body;
    let sql = "INSERT INTO games (name, type, color) VALUES (?, ?, ?)";
    let sqlArr = [name, type, color];
    
    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
      if (err) {
        return res.send({ code: 500, msg: '新增游戏失败', error: err });
      }
      res.send({ code: 200, msg: '新增游戏成功' });
    });
  },

  // 3. 编辑/更新游戏
  updateGame: (req, res) => {
    let { id, name, type, color } = req.body;
    let sql = "UPDATE games SET name=?, type=?, color=? WHERE id=?";
    let sqlArr = [name, type, color, id];
    
    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
      if (err) {
        return res.send({ code: 500, msg: '更新游戏失败', error: err });
      }
      res.send({ code: 200, msg: '更新游戏成功' });
    });
  },

  // 4. 删除游戏
  deleteGame: (req, res) => {
    let { id } = req.query; // GET 请求参数通常在 query 里
    let sql = "DELETE FROM games WHERE id = ?";
    let sqlArr = [id];
    
    dbConfig.sqlConnect(sql, sqlArr, (err, data) => {
      if (err) {
        return res.send({ code: 500, msg: '删除游戏失败', error: err });
      }
      res.send({ code: 200, msg: '删除游戏成功' });
    });
  }
};