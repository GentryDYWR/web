//mysql数据库访问文件，包含了mysql的服务器设置
const mysql = require("mysql2")
module.exports={
    config:{
        host:"localhost",
        port:'3306',
        user:'root',
        password:'899003',
        database:'myweb'
    },
    //连接数据库，使用mysql链接池的方式
    //sql:要执行的sql命令
    //sqlArr:sql查询变量的值
    //callback：执行查询后的回调值
    sqlConnect:function(sql,sqlArr,callback)
     {
        var pool=mysql.createPool(this.config);
        pool.getConnection((err,conn)=>{
            if(err)
            {
                console.log("链接数据库失败,错误详情：",err)
                return
            }
            conn.query(sql,sqlArr,callback);
            conn.release();
        })
     }
    }