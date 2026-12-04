<script setup>
import {useSidebarStore} from '@/store/user'
const useSidebar = useSidebarStore()

    
</script>

<template>
    <div class="body">
        <div class="flex">
            <div class="stylef"><label><input type="radio" name="language">中文</label></div>
            <div class="stylef"><label><input type="radio" name="language">中文繁體</label></div>
            <div class="stylef"><label><input type="radio" name="language">English</label></div>
            <div class="stylef"><label><input type="radio" name="language">ລາວ</label></div>
            <div class="stylef"><label><input type="radio" name="language">Français</label></div>
        </div>
        <div class="flex">
            <div class="stylef"><label><input type="radio" name="language">Deutsch</label></div>
            <div class="stylef"><label><input type="radio" name="language">Español</label></div>
            <div class="stylef"><label><input type="radio" name="language">Русский</label></div>
            <div class="stylef"><label><input type="radio" name="language">한국어</label></div>
        </div>
    </div>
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
    display: flex;
}
.stylef{
    border: 1px solid rgb(219, 210, 210);
    width: 100px;
    height: 40px;
    margin-right: 10px;
    margin-top: 20px;
    padding-top: 8px;
    padding-left: 5px;

}


</style>