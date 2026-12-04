<script setup>
import { RouterView,RouterLink, useRouter } from 'vue-router';
import { ref } from 'vue';
import {changePasswordApi} from '@/api/user'
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
const oldPassword = ref('')
const newPaaword = ref('')
const newPaawords = ref('')
const router = useRouter()
const newstyle = ref(null)
const mistiff = ref(null)
const newstyles = ref(null)
const mistiss = ref(null)
const news = ref(null)

const Comfirm = async()=>{
    mistiff.value.style.display='none'
    mistiss.value.style.display='none'
    newstyle.value.style.border='1px solid black'
    newstyles.value.style.border='1px solid black'
    news.value.style.border='1px solid black'

    
    
    if(newPaaword.value===oldPassword.value){
        newstyle.value.style.border='1px solid red'
        news.value.style.border='1px solid red'
        mistiff.value.style.display = 'block'
        return
    }
    if(newPaaword.value!==newPaawords.value){
        newstyles.value.style.border='1px solid red'
        newstyle.value.style.border='1px solid red'
        mistiss.value.style.display = 'block'
        return
    }
    const res = await changePasswordApi({
        oldpassword:oldPassword.value,
        newpassword:newPaaword.value
    })
    if(res.data.code==='200'){ 
        router.push('/Account/Password/PasswordChangeSuccessfully')
    
    }
    else{
        news.value.style.border='1px solid red'

    }
     

}
    
</script>

<template>
    <div class="body">
        <div class="flex">
            <div class="tishici">旧密码:</div>
            <div class="passwords"><input type="password" v-model="oldPassword" placeholder="请输入" ref="news"></div>
            <RouterLink to="/Account/Password/ForgotPassword" class="tishicif">忘记密码</RouterLink>
        </div>
        <div class="flex">
            <div class="tishici">新密码：</div>
            <div class="passwords"><input type="password" v-model="newPaaword" placeholder="请输入" ref="newstyle"></div>
            <div class="mistif" ref="mistiff">新密码和旧密码不能一致</div>
        </div>
        <div class="flex">
            <div class="tishici">确认新密码：</div>
            <div class="passwords"><input type="password" v-model="newPaawords" placeholder="请输入" ref="newstyles"></div>
            <div class="mistis" ref="mistiss">两次密码不一致</div>
        </div><div class="flex">
            <div class="tishici">验证码</div>
            <div class="passwords"><input type="text" value="请输入"></div>
        </div>
        <div class="position" @click="Comfirm"><button>确定</button></div>
    </div>
    <div><router-view></router-view></div>
</template>

<script>

    
</script>

<style scoped>
.body{
    position: fixed;
    top: 240px;
    left:  v-bind('useSidebar.left');
    width: 100%;
    height: 660px;
     
    color: black;
    padding-top: 30px;
    padding-left: 30px;
     
}
.flex{
    margin-top: 10px;
    display: flex;
    height: 40px;
    width: 100%;
     
}
.tishici{
    height: 40px;
    width: 150px;
     
    color: rgb(176, 173, 173);
    line-height: 40px;
    
}
.tishicif{
    height: 40px;
    width: 80px;
     
    color: rgb(142, 200, 247);
    line-height: 40px;
    background-color: white;
    
}
.passwords{
    height: 40px;
    width: 300px;
     
     
    
}
input[type="password"]{
    width: 250px;
    height: 40px;
    border: 1px solid black;
}
input[type='text']{
    width: 200px;
    height: 40px;
}
.position{
    width: 200px;
    height: 40px;
     
    margin-top: 20px;
    margin-left: 600px;
}
button{
    width: 150px;
    height: 40px;
    border-radius: 20px;
    background-color:  rgb(77,88,181 );
    color: white;
}
.mistif{
    color: red;
    line-height: 40px;
    display: none;
}
.mistis{
    color: red;
    line-height: 40px;
    display: none;
}


</style>