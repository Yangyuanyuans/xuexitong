<script setup>
import { RouterView,RouterLink } from 'vue-router';
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()  
</script>

<template>
    <div class="body">
        <div><textarea ></textarea></div>
        <div class="flex">
            <div><a href="#">客服</a></div>
            <RouterLink to="/Account/DeleteAccount/LogoutConfirm" class="button"> 注销/解绑 </RouterLink>
        </div>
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
textarea{
    height: 300px;
    width: 600px;
    border: 1px solid gray;
    border-radius: 15px;

}
a{
    color: rgb(95, 129, 224);
}
.button{
    margin-left: 450px;
    background-color: rgb(77,88,181 ) ;
    color: white;
    width: 100px;
    height: 30px;
    border-radius: 15px;
    text-align: center;
    line-height: 22px;
}
.flex{
    display: flex;
}


</style>