const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 确保存储目录存在 (你的 public/images 目录)
const uploadDir = path.join(__dirname, '../public/images');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置上传存储规则
const storage = multer.diskStorage({
  // 1. 设置图片存储路径
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  // 2. 设置图片文件名称 (防止重名覆盖)
  filename: function (req, file, cb) {
    // 生成唯一的文件名：当前时间戳 + 随机数 + 原后缀名
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname); // 获取如 .png, .jpg 后缀
    cb(null, uniqueSuffix + ext);
  }
});

// 导出配置好的 multer 实例
const upload = multer({ storage: storage });
module.exports = upload;