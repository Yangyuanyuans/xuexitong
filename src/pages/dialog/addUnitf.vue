<script setup>
import router from '@/router';
import left from '@/assets/images/left1.png'
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
</script>

<template>
    <div class="body">
        <div class="dialog">
            <div class="flexf">
                 
                <div @click="router.push('/Account/basicInformation')" class="position"><img class="daxiao" :src="left" alt=""></div>
            </div>
            <div class="yangshi">单位验证</div>
            <div class="p1"><input type="tel" placeholder="单位UC码/单位名称"></div>
             
            <div @click="router.push('/Account/basicInformation/addUnitf/addUnits')" class="queding">下一步</div>
             
        </div>
    </div>
    <div><router-view></router-view></div>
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
    width: 30px;
    height: 30px;
}
.position{
    margin-left:20px;
    margin-top: 10px;
}
.yangshi{
    margin-left: 50px;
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
input[type='tel']{
    width: 250px;
    height: 40px;
    margin-top: 20px;
    
}
.p1{
    margin-left: 150px;
}

</style>