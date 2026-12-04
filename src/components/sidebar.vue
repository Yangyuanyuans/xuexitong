<script setup>
import { ref } from 'vue'
import s1 from '@/assets/images/s1.png'
import s2 from '@/assets/images/s2.png'
import s3 from '@/assets/images/s3.png'
import s4 from '@/assets/images/s4.png'
import s5 from '@/assets/images/s5.png'
import s6 from '@/assets/images/s6.png'
import s7 from '@/assets/images/s7.png'
import s8 from '@/assets/images/s8.png'
import s9 from '@/assets/images/s9.png'
import s10 from '@/assets/images/s10.png'
import left from '@/assets/images/left1.png'
import right from '@/assets/images/right.png'
import { RouterView,RouterLink } from 'vue-router'
import { useAvaterStore } from '@/store/user'
const AvatarStore = useAvaterStore()
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
const count = ref(0)
const leftf =()=>{
    if(count.value%2!==0){
        useSidebar.left='250px'
        AvatarStore.leftsf=left
        useSidebar.with='200px'
        useSidebar.juli='160px'

    }
    else{
        useSidebar.left='150px'
        AvatarStore.leftsf=right
        useSidebar.with='120px'
        useSidebar.juli='80px'


    }
    count.value++
}
     

     
</script>
<template>
    <div class="hole">
        <div class="top">
            <div class="avatar"><img class="avatar-sise" :src="AvatarStore.avatar"></div>
            <div class="word">杨媛媛</div>
            <RouterLink to="/Home" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s1' alt=""></div>
                <div class="wordt">首页</div>
            </RouterLink>
            <RouterLink to="/Commo" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s2' alt=""></div>
                <div class="wordt">常用</div>
            </RouterLink>
            <RouterLink to="/AppCenter" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s3' alt=""></div>
                <div class="wordt">应用中心</div>
            </RouterLink>
            <RouterLink to="/Courses" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s4' alt=""></div>
                <div class="wordt">课程</div>
            </RouterLink>
            <RouterLink to="/Registration" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s5' alt=""></div>
                <div class="wordt">微专业报名</div>
            </RouterLink>
            <RouterLink to="/Node" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s6' alt=""></div>
                <div class="wordt">笔记</div>
            </RouterLink>
            <RouterLink to="/Message" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s7' alt=""></div>
                <div class="wordt">消息</div>
            </RouterLink>
            <RouterLink to="/Groups" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s8' alt=""></div>
                <div class="wordt">小组</div>
            </RouterLink>
            <RouterLink to="/CloudDisk" class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s9' alt=""></div>
                <div class="wordt">云盘</div>
            </RouterLink>
            <RouterLink to="/Contacts"  class="munu-item">
                <div class="item-position"><img class="item-sise" :src='s10' alt=""></div>
                <div class="wordt">通讯录</div>
            </RouterLink>
            <div class="item-f">
                
                <div class="item-f-position" @click="leftf"><img  class="item-f-sise" :src='AvatarStore.leftsf'></div>
            </div>

        </div>
         
        
    </div>
</template>

<style scoped>
.hole{
    position: fixed;
    top: 110px;
    left: 20px;
    border-radius: 10px;

    height: 790px;
    width: v-bind('useSidebar.with');
    background-color: rgb(77,88,181 );
}
.top{
    height: 200px;
    border-bottom: 1px solid white;
}
.avatar{
    height: 110px;
     
    display: flex;
    justify-content: center;
    padding-top: 35px;
}
.avatar-sise{
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: white;
    object-fit: cover;
}
.word{
    text-align: center;
    color: white;
    height: 90px;
     
}
.munu-item{
    display: flex;
    height: 55px;
    
     
}
.munu-item:hover{
    background-color:rgba(255, 255, 255, 0.14);
}
.item-sise{
    height: 20px;
    width: 20px;
}
.item-position{
    padding: 20px;
    width: 50px;
     
}
.wordt{
    width: 150px;
    
    color: white;
    padding-top: 17px;

}
.item-f{
    display: flex;
    height: 35px;
     
     
    padding-left:v-bind('useSidebar.juli');

}
.item-f-position{
    width: 35px;
    height: 35px;
     
    

}
.item-f-sise{
    
    width: 30px;
    height: 30px;


}


</style>