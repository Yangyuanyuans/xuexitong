let oldPassword='1234567'
let phoneNu='15000000947'
export default[
    {
        url:'/api/changePassword',
        method:'post',
        response(req){
            
            const {oldpassword,newpassword} = req.body||{}
            if(oldPassword !=oldpassword){
                return{
                    code:'400',
                    msg:'旧密码不正确',
                }
            }
            oldPassword = newpassword
            
            return{
                code:'200',
                msg:'密码修改成功',
            }
        }
    },
    {
        url:'/api/fasongyanzhengma',
        method:'post',
        response(req){
            const {phone} = req.body||{}
            let Number = String(Math.floor(Math.random()*10000)).padStart(4,'0')

            if(phone.length!==11){
                

                return{
                    code:'400',
                    msg:'请输入正确手机号'


                }
            
            }
            
            
            
            return{
                
                code:'200',
                msg:'发送验证码成功',
                data:{
                    code:Number

                }
            }
        }
    },
    
    {
        url:'/api/mima',
        method:'post',
        response(req){
            const {newpasswords,yanzhengma,yan} = req.body||{}
            if(yan!==yanzhengma){
                return{
                    code:'400',
                    msg:'验证码错误'
                }
            }
            oldPassword=newpasswords
            return{
                code:'200',
                msg:'密码修改成功'
            }
        }
    }
    ,
    {
        url:'/api/ziliao',
        method:'post',
        response(req){
             
            return{
                name:'杨媛媛',
                id:'1234567',
                 
                unit:'重庆理工大学',
                unitId:'12500000',
                unitP:'理工大学图书馆',
                phoneN:phoneNu

            }
            
        }

    }
    ,
    {
        url:'/api/changePhoneNumber',
        method:'post',
        response(req){

            const {phoneNumber,yanzhenga,yan} = req.body||{}
            if(yanzhenga!==yan){
                return{
                    code:'400',
                    msg:'验证码错误'
                }
            }
            phoneNu=phoneNumber
            return{
                code:'200',
                msg:'密码修改成功'
            }
             
        }
    }
]
































































































































































































































































































































































































































































