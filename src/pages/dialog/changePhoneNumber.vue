<script setup>
import router from '@/router';
import cha from '@/assets/images/cha.png'
import {yanzhengma} from '@/api/user'
import { ref ,onMounted,watch} from 'vue';
import { useRoute } from 'vue-router';
import{changePhoneNumber} from '@/api/user'
const new1=ref('')
const new2 =ref('')
const yan = ref('')
const tisi = ref('')
const route = useRoute();
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()


const getYanzhengma = async()=>{
    const res = await yanzhengma({
        phone:new1.value
    })
    if(res.data.code==='200'){
        yan.value = res.data.data.code
        tisi.value=''
    }
    else{
        tisi.value= res.data.msg
        yan.value=''
    }

    
}
const queding = async()=>{
    const res = await changePhoneNumber({
        phoneNumber:new1.value,
        yanzhenga:new2.value,
        yan:yan.value

    })
    if(res.data.code==='200'){
        router.push('/Account/basicInformation')
    }
    else{
        tisi.value=res.data.msg
    }


}
watch(() => route.path, () => {
    if (route.path === '/Account/basicInformation') {
        getbassicInfomation()
    }
})
</script>

<template>
    <div class="body">
        <div class="dialog">
            <div class="flexf">
                <div class="yangshi">新手机号</div>
                <div @click="router.push('/Account/basicInformation')" class="position"><img class="daxiao" :src="cha" alt=""></div>
            </div>
            <div class="p1">手机号：<input type="tel" class="tel1" v-model="new1"></div>
            <div class="flexf">
                <div class="p1">验证码：<input type="tel" class="tel2" v-model="new2"></div>
                <div class="tel3" @click="getYanzhengma">获取验证码</div>
            </div>
            <div class="po">验证码：{{ yan }}</div>
            <div class="po1">{{ tisi }}</div>
            <div @click="queding" class="queding"  >确定</div>
             
        </div>
    </div>
</template>

 
<style scoped>
.body{
    position: fixed;
    top: 240px;
    left:  v-bind('useSidebar.left');
    width: 100%;
    height: 790px;
    
    color: black;
    background-color: rgba( 0,0,0,0.5);
     
}
.dialog{
    margin-left: 220px;
    margin-top: 150px;
    background-color: white;
    width: 600px;
    height: 400px;
    border-radius: 10px;
    padding-top: 5px;
}
.daxiao{
    width: 20px;
    height: 20px;
}
.position{
    margin-left:440px;
}
.yangshi{
    margin-left: 20px;
    font-size: 25px;
    margin-top: 15px;
}
 
 
 
.queding{
    margin-top: 20px;
    width: 400px;
    height: 30px;
    background-color: rgb(113, 151, 228);
    color: white;
    border-radius: 20px;
    text-align: center;
    padding-top: 2px;
    margin-left: 50px;
}
.flexf{
    display: flex;
}


.p1{
    margin-left: 55px;
}
.tel1{
    width: 250px;
    height: 40px;
    margin-top: 20px;

}
.tel2{
    width: 150px;
    height: 40px;
    margin-top: 20px;

}
.tel3{
    width: 80px;
    height: 40px;
    margin-top: 20px;
    border: 1px solid rgb(40, 38, 38);
    margin-left: 20px;
    border-radius: 10px;
    line-height: 40px;
}
.po{
    margin-left: 55px;
}
.po1{
    margin-left: 55px;
    color: red;
}
 


</style>