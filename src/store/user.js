import { defineStore } from "pinia";
 export const useAvaterStore = defineStore('avatar',{
    //真正存储数据的地方
    state(){
        return{
            avatar:'/src/assets/images/avatar.png'
        }
    }
})