<template>
    <div><navbar/> </div>
    <div><sidebar/></div>
    <div><router-view></router-view></div>
    
    

</template>
<script setup>
import navbar from './components/navbar.vue';
import sidebar from './components/sidebar.vue';
import { RouterView ,RouterLink} from 'vue-router';
</script>


<style scoped>

</style>
