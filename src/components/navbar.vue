<template>
    <div class="back">
        <div class="left"><strong>重庆理工大学（学生）</strong></div>
        <div class="right">
            <div class="right-f">输入邀请码</div>
            <RouterLink to="/Account" class="right-r">
                <div class="avatarstyle-p"><img class="avatarstyle" :src="AvatarStore.avatar" alt="" ></div>
                <div class="word">杨媛媛</div>
                <div class="down"><img class="downSise" :src="DownImange" alt=""></div>
            </RouterLink>
        </div>
    </div>
     

</template>
<script setup>

import DownImange from '@/assets/images/down.png'
import { RouterView,RouterLink } from 'vue-router';
import {useAvaterStore} from '@/store/user'
const AvatarStore = useAvaterStore()
 
     

</script>



<style scoped>
.back{
    display: flex;
    background-image: url('../assets/images/top-bg.png');
    width: 100%;
    height: 80px;
    background-color: blue;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    justify-content: space-between;
    
     
}
.left{
    
    height: 80px;
    color: white;
     
    width: 150px;
    line-height: 80px;
    margin-left: 20px;
     
    
    
}
.right{
    display: flex;
    width: 200px;
    height: 80px;
     
}
.right-f{
    height: 80px;
    width: 75px;
    line-height: 80px;
    color: white;
     
    font-size: 14px;

}
.right-r{
    display: flex;
    height: 80px;
    width: 120px;
    line-height: 80px;
    padding-left: 5px;
     
}
.avatarstyle-p{
    line-height: 100px;
}
.avatarstyle{
    width: 32px;
    height: 32px;
    border-radius: 50px;
    object-fit: cover;
    background-color: white;
}
.word{
    width: 60px;
    margin-left: 5px;
    color: white;
    font-size: 14px;
}
.down{
    height: 80px;
    width: 30px;
     
    margin-left: 5px;
    line-height: 80px;
}
.downSise{
    width: 14px;
}


</style>