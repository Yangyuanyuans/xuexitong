<script setup>
import router from '@/router';
import left from '@/assets/images/left1.png'
import {yanzhengma} from '@/api/user'
import { mima } from '@/api/user';
import {ref} from'vue'
const phoneNumber = ref('')
const yanzhengmaNumber = ref('')
const newPasswords = ref('')
const yan = ref('')
const tisi = ref('')


const getyanzhengma = async()=>{
    const res = await yanzhengma({
        phone:phoneNumber.value,
        
    })
    if(res.data.code==='200'){
        yan.value = res.data.data.code

    }
    else{
        yan.value=res.data.msg
    }
}
const queding = async()=>{
    const res = await mima({
        newpasswords:newPasswords.value,
        yanzhengma:yanzhengmaNumber.value,
        yan:yan.value,

    })
    if(res.data.code!=='200'){
        tisi.value=res.data.msg
    }
    else{
        tisi.value=res.data.msg
    }

}


    
</script>

<template>
    <div class="body">
        <div class="dialog">
            <div class="flex">
                <div @click="router.push('/Account/Password')" class="flex">
                    <div class="img"><img class="daxiao" :src="left" alt=""></div>
                    <div class="fanhui">返回</div>

                </div>
                <div class="kefu">客服</div>
            </div>
            <div class="weizhis">忘记密码</div>
            <div class="weizhif">
                <div class="weizhi">
                    <input type="tel" placeholder="手机号" class="shoujihao" v-model="phoneNumber"  >
                </div>
                <div class="flex">
                    <div class="weizhi"><input type="tel" value="验证码" class="yanzhengma" v-model="yanzhengmaNumber"  ></div>
                    <div class="yanzhen" @click="getyanzhengma">获取验证码</div>
                </div>
                <div class="weizhi"><input type="password" placeholder="设置新密码" v-model="newPasswords" ></div>
                <div>验证码：{{ yan }}</div>
                <div>{{ tisi }}</div>
                <div class="queding" @click="queding">确定</div>
                <div></div>
            </div>
        </div>
        
    </div>
</template>

 

<style scoped>
.body{
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: whitesmoke;
     
}
.dialog{
    margin-top: 150px;
    margin-left: 600px;
    height: 600px;
    width: 500px;
    background-color: white;
    border-radius: 20px;
}
.flex{
    display: flex;
}
.img{
    height:30px ;
    width: 30px;
     

}
.daxiao{
    height: 30px;

}
.fanhui{
     
    margin-top: 5px;
}
.kefu{
    margin-left: 400px;
    margin-top: 5px;
    color: rgb(77, 166, 222);
}
.weizhif{
    margin-left: 100px;
    margin-top: 20px;
}
.weizhis{
    padding-top: 20px;
    margin-left: 30px;
    font-size: 25px;
}
 
input[type='text']{
    height: 40px;
    width: 300px;
    border-radius: 20px;
    border: 1px solid gray;
}
.weizhi{
    margin-top: 15px;
}
input[type='password']{
    height: 40px;
    width: 300px;
    border-radius: 20px;
    border: 1px solid gray;
}
.queding{
    margin-top: 30px;
    width: 300px;
    height: 40px;
    border-radius: 20px;
    color: white;
    background-color: rgb(59, 103, 223);
    text-align: center;
    line-height: 40px;
}
.yanzhengma{
    height: 40px;
    width: 200px;
    border-radius: 20px;
    border: 1px solid gray
}
.shoujihao{
    height: 40px;
    width: 300px;
    border-radius: 20px;
    border: 1px solid gray

}
.yanzhen{
    height: 40px;
    width: 90px;
    border-radius: 20px;
    border: 1px solid gray;
    margin-top: 15px;
    margin-left: 10px;
    text-align: center;
    line-height: 40px;
    color: rgb(77, 166, 222);

}

</style>