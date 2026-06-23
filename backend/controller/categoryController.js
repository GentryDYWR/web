var dbconfig=require("../utils/dbconfig")//引入mysql访问文件

getCategory=function(req, res, next) {
    var sql="select * from t_category"
    var sqlArr=[]
    var callback=(err,data)=>{
      if(err)
        console.log("查询错误"+err)
      else
      {
        res.send({
          list:data
        })
      }    
    }
    dbconfig.sqlConnect(sql,sqlArr,callback);
  }

createCategory=function(req, res, next) {
  var sql="insert into t_category(c_name,c_status) values(?,?)"
  var sqlArr=[req.body.c_name,req.body.c_status]
  var callback=(err,data)=>{
    if(err)
    {
      console.log("查询错误"+err)
      res.send({
        code:500,
        msg:"创建失败"})
    }
    else
    {
      res.send({
        code:200,
        msg:"创建成功"
      })
    }    
  }
  dbconfig.sqlConnect(sql,sqlArr,callback);
}
updateCategory=function(req, res, next) {
  var sql="update t_category set c_name=?,c_status=? where id=?"
  var sqlArr=[req.body.c_name,req.body.c_status,req.body.id]
  var callback=(err,data)=>{
    if(err)
    {
      console.log("查询错误"+err)
      res.send({
        code:500,
        msg:"修改失败"})
    }
    else
    {
      res.send({
        code:200,
        msg:"修改成功"
      })
    }    
  }
  dbconfig.sqlConnect(sql,sqlArr,callback);
}
deleteCategory=function(req, res, next) {
  var sql="delete from  t_category where id=?"
  var sqlArr=[req.query.id]
  var callback=(err,data)=>{
    if(err)
    {
      console.log("查询错误"+err)
      res.send({
        code:500,
        msg:"查询错误"})
    }
    else
    {
      res.send({
        code:200,
        msg:"删除成功"
      })
    }    
  }
  dbconfig.sqlConnect(sql,sqlArr,callback);
}
module.exports={
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory
}