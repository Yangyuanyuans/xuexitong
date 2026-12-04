import { defineStore } from "pinia";
export const useAvaterStore = defineStore('avatar',{
    //真正存储数据的地方
    state(){
        return{
            avatar:'/src/assets/images/avatar.png',
            leftsf:'/src/assets/images/left1.png'
             

        }
    }
})
export const useSidebarStore = defineStore('sidebar',{
    state(){
        return{
            left:'250px',
            with:'200px',
            juli:'160px'
        }
    }
})