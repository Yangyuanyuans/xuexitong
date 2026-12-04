1,导入mockjs
2，调用mock方法 生成模拟的数据
var data=Mock.mock({...})
语法规范
1，数据模板的定义规范
'name（对象的属性名）|rule（字段的生成规则）':value（属性值）
2 数据占位符的定义规范
@占位符
@占位符（参数[,参数]）
属性值是字符串
‘name|min-max’：string 
‘name|count’：string
属性值是数字
‘name|min-max’：number
数据占位符
@id（）：得到随机的id
@cname（）：得到随机的中文名字
在vue中的使用
1，定义接口路由，在接口中返回mock模拟的数据
参数1 接口地址 参数2 服务器处理函数
res.json(data) 将模拟的数据转成json返回给浏览器
2，在vue.config.js中配置devserver在before属性中引入接口路由函数
3，使用axios调用该接口，获取数据
