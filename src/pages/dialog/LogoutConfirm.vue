<script setup>
import cha from '@/assets/images/cha.png'
import router from '@/router';
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()

    
</script>

<template>
    <div class="body">
        <div class="dialog">
            <div class="flexf">
                <div class="yangshi">提示</div>
                <div @click="router.push('/Account/DeleteAccount')" class="position"><img class="daxiao" :src="cha" alt=""></div>
            </div>
            <div class="zhengwen">注销后账号无法登录，账号数据将在1天内彻底删除，是否确认注销</div>
            <div class="flex">
                <div @click="router.push('/Account/DeleteAccount')" class="qvxiao">取消</div>
                <div @click="router.push('/Account/DeleteAccount')" class="queding">确定</div>
            </div>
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
    margin: 220px;
    background-color: white;
    width: 600px;
    height: 300px;
    border-radius: 10px;
    padding-top: 5px;
}
.daxiao{
    width: 20px;
    height: 20px;
}
.position{
    margin-left:500px;
}
.yangshi{
    margin-left: 20px;
    font-size: 25px;
    margin-top: 15px;
}
.zhengwen{
    margin-left: 20px;
    color: grey;
    margin-top: 30px;
}
.flex{
    display: flex;
    margin-top: 40px;
}
.qvxiao{
    margin-left: 400px;
    margin-right: 20px;
    width: 80px;
    height: 30px;
    border: 1px solid rgb(144, 210, 238);
    color: rgb(144, 210, 238);
    border-radius: 20px;
    text-align: center;
    padding-top: 2px;
}
.queding{
    width: 80px;
    height: 30px;
    background-color: rgb(113, 151, 228);
    color: white;
    border-radius: 20px;
    text-align: center;
    padding-top: 2px;
}
.flexf{
    display: flex;
}
</style>