

<template>
    <div class="body">
        <div><strong>姓名</strong>：杨媛媛</div>
        <br>
        <div class="flex">
            <div><strong>id:</strong></div>
            <div class="juli">1234567</div>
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
            <div>150****0947</div>
            <div><a href="#">修改</a></div>
        </div>
        <br>
        <div>单位<a href="#">+添加单位</a></div>
        
        <hr>
        <div class="wz">重庆理工大学</div>
        <div class="color">学号/工号:12345678</div>
        <hr>
        <div class="wz">重庆理工大学图书馆</div>
        <div class="color">学号/工号:12345678</div>
        
    </div>
</template>
<script setup>
    
    

    


</script>


<style scoped>
.body{
    position: fixed;
    top: 240px;
    left: 250px;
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
a{
    color: rgb(46, 131, 216);
    padding-left: 20px;
}
.wz{
    margin-top: 3px;
}
.color{
    color: gray;
    font-size: 14px;
    margin-top: 0px;
}
</style>