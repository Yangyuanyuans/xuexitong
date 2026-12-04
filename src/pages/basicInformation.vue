

<template>
    <div class="body">
        <div><strong>姓名</strong>：{{name}}</div>
        <br>
        <div class="flex">
            <div><strong>id:</strong></div>
            <div class="juli">{{ id }}</div>
        </div>
        <br>
        <div class="flex">
            <div>性别</div>
            <div class="juli-t"><label><input type="radio" name="gender" >男 </label></div>
            <div class="juli-t"><label><input type="radio" name="gender">女</label></div>
        </div>
        <br>
        <div class="flex">
            <div>手机号：</div>
            <div>{{phoneN}}</div>
            <div ><RouterLink to="/Account/basicInformation/changePhoneNumber" class="color1">修改</RouterLink></div>
        </div>
        <br>
        <div class="flex">单位 <RouterLink to="/Account/basicInformation/addUnitf" class="color1">+添加单位</RouterLink> </div>
        
        <hr>
        <div class="wz">{{ unit }}
        </div>
        <div class="color">学号/工号:{{ unitId}}</div>
        <hr>
        <div class="wz">{{unitP}}</div>
        <div class="color">学号/工号:{{  unitId}}</div>
        
    </div>
    <div><router-view></router-view></div>
</template>
<script setup>
import { RouterView,RouterLink } from 'vue-router';
import {ziliao} from '@/api/user'

import { ref,onMounted} from 'vue';
const unit = ref('')
const id = ref('')
const unitId = ref('')
const unitP = ref('')
const name = ref('')
const phoneN = ref('')
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
const getbassicInfomation = async()=>{
    const res = await ziliao({
    })
    unit.value=res.data.unit
    id.value= res.data.id
    unitId.value = res.data.unitId
    unitP.value=res.data.unitP
    name.value = res.data.name
    phoneN.value = res.data.phoneN

}


onMounted(()=>{
    getbassicInfomation()
})


    


</script>


<style scoped>
.body{
    position: fixed;
    top: 240px;
    left: v-bind('useSidebar.left');
    width: 100%;
    height: 660px;
     
    padding-top: 80px;
    color: black;
    padding-left: 30px;
}
.flex{
    display: flex;
}
.juli{
    margin-left: 30px;
}
.juli-t{
    margin: 0 10px;
}

.wz{
    margin-top: 3px;
}
.color{
    color: gray;
    font-size: 14px;
    margin-top: 0px;
}
.color1{
    padding-left: 15px;
    color:rgb(46, 131, 216) ;
}
</style>