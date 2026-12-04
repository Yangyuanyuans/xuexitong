<script setup>
import z from '@/assets/images/z.png'
import { RouterView,RouterLink } from 'vue-router';
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
</script>
<template>
    <div class="body">
        <div class="top">
            <div class="img-position"><img class="img-sise" :src="z" alt=""></div>
            <div class="word"><strong>账号管理</strong></div>
        </div>
        <div class="bottom">
            <RouterLink to="/Account/basicInformation" class="item">修改资料</RouterLink>
            <RouterLink to="/Account/ChangeAvatar" class="item">修改头像</RouterLink>
            <RouterLink to="/Account/Password" class="item">密码管理</RouterLink>
            <RouterLink to="/Account/DeleteAccount" class="item">注销账号</RouterLink>
            <RouterLink to="/Account/Language" class="item">语言</RouterLink>
            
        </div>
        <div class="color"></div>
        <div><router-view></router-view></div>
        
    </div>
</template>
<style scoped>
.body{
    position: fixed;
    top: 110px;
    left: v-bind('useSidebar.left');
    width: 100%;
    height:130px ;
     
}
.top{
    display: flex;
    height: 70px;
     
}
.bottom{
    height: 40px;
     
    display: flex;
}
.item{
    width: 100px;
     
    text-align: center;
    padding-top: 10px;
    color: black;
}
.item:hover{
    background-color: white;
    border-bottom: 2px solid red;
}
.img-position{
    width: 50px;
    height: 50px;
     
    margin: 9px;
}
.img-sise{
    width: 50px;
    height: 50px;
}
.word{
    padding-top: 15px;
    font-size: 20px;
    
}
.color{
    width: 100%;
    height: 20px;
    background-color: whitesmoke;
}


</style>