<script setup>
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()
    
</script>

<template>
    <div class="body">
        <div>首页</div>
    </div>
</template>

<script>

    
</script>

<style scoped>
.body{
    position: fixed;
    top: 110px;
    left: v-bind('useSidebar.left');
    width: 100%;
    height: 790px;
    border:1px solid red;
    color: black;
     
}


</style>