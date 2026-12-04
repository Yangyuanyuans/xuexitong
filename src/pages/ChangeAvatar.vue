<template>
    <div class="body">
        <div class="word">上传新头像后会立即同步到顶部栏与侧边栏，并保存在浏览器本地。</div>
        <div class="flex">
            <div class="touxiang">
                <img class="touxiangf" :src="AvatarStore.avatar" alt="">
            </div>
            <div class="box">选择图片<input type="file" @change="AvatarChange" ></div>
        </div>
        
    </div>
</template>

<script setup>
import { useAvaterStore } from '@/store/user';
const AvatarStore = useAvaterStore()
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
const AvatarChange = (e)=>{
    const file  = e.target.files[0]
    if(!file){
        return
    }
    const rearder =new FileReader()
    rearder.readAsDataURL(file)
    rearder.onload=()=>{
        AvatarStore.avatar= rearder.result
    }
}


    
</script>

<style scoped>
.body{
    position: fixed;
    top: 240px;
    left: v-bind('useSidebar.left');
    width: 100%;
    height: 660px;
     
    color: black;
    padding-left: 40px;
    padding-top: 50px;
    
     
}
.flex{
    display: flex;
}
.word{
    color: rgb(104, 99, 99);
    font-size: 18px;
}
.box{
    position:relative;
    height: 50px;
    width: 140px;
     
    background-color: rgb(85, 129, 225);
    border-radius: 25px;
    color: white;
    text-align: center;
    line-height: 50px;
    font-size: 20px;
    margin-left: 50px;
    margin-top: 80px;

}
input[type='file']{
    position: absolute;
    opacity:0 ;
    height: 100%;
    width: 100%;
    inset: 0;
}
.touxiang{
    width: 150px;
    height: 150px;
    border-radius: 8px;
    border: 1px solid grey;
    margin-top: 30px;
}
.touxiangf{
    width: 150px;
    height: 150px;
    object-fit: cover;
    border-radius: 8px;
}


</style>