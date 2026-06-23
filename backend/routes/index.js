var express = require('express');
var router = express.Router();
var movieController = require('../controller/movieController');
var bookController = require('../controller/bookController');

// 引入你写好的所有控制器
var articleController = require('../controller/articleController');
var categoryController = require('../controller/categoryController');
var memoController = require('../controller/memoController');
var excerptController = require('../controller/excerptController');
var upload = require('../utils/uploadConfig'); // 引入图片上传配置
var gameController = require('../controller/gameController'); // 引入控制器

/* ================== 分类管理接口 ================== */
// （找回丢失的分类路由）
router.get('/getcategory', categoryController.getCategory);
router.post('/createcategory', categoryController.createCategory);
router.post('/updatecategory', categoryController.updateCategory);
router.get('/deletecategory', categoryController.deleteCategory);

/* ================== 文章(随笔)管理接口 ================== */
router.get('/getarticles', articleController.getArticles);
router.post('/addarticle', articleController.addArticle);
router.get('/deletearticle', articleController.deleteArticle);
router.get('/getarticlebyid', articleController.getArticleById);
router.post('/updatearticle', articleController.updateArticle);

/* ================== 备忘录接口 ================== */
router.post('/addmemo', memoController.addMemo);
router.get('/getmemos', memoController.getMemos);
router.get('/deletememo', memoController.deleteMemo);

/* ================== 摘抄接口 ================== */
router.post('/addexcerpt', excerptController.addExcerpt);
router.get('/getexcerpts', excerptController.getExcerpts);
router.get('/deleteexcerpt', excerptController.deleteExcerpt);

/* ================== 通用图片上传接口 ================== */
// upload.single('file') 表示接收前端传来的名为 'file' 的单个文件
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.send({ code: 400, msg: '上传失败，未获取到文件内容' });
  }
  
  // 拼接图片的网络访问路径
  // 因为你在 app.js 中已经设置了 public 为静态资源托管目录
  // 所以存入 public/images/xxx.jpg 的文件，可以直接通过 /images/xxx.jpg 访问
  const fileUrl = `/images/${req.file.filename}`;
  
  res.send({ 
    code: 200, 
    msg: '图片上传成功', 
    data: { url: fileUrl } // 把生成的图片路径返回给前端存入数据库
  });
});
router.post('/addmovie', movieController.addMovie);
router.get('/getmovies', movieController.getMovies);
router.get('/deletemovie', movieController.deleteMovie);

router.post('/addbook', bookController.addBook);
router.get('/getbooks', bookController.getBooks);
router.get('/deletebook', bookController.deleteBook);
// 在 routes/index.js 里补齐这四条路由
router.get('/getgames', gameController.getGames);
router.post('/addgame', gameController.addGame);
router.post('/updategame', gameController.updateGame); // 新增的更新路由
router.get('/deletegame', gameController.deleteGame);
module.exports = router;