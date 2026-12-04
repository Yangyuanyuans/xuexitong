import {createRouter,createWebHashHistory} from 'vue-router'
import account from '@/pages/Account.vue'
import BasicInformation from '@/pages/basicInformation.vue'
import changeAvatar from '@/pages/ChangeAvatar.vue'
import deleteAccount from '@/pages/DeleteAccount.vue'
import language from '@/pages/Language.vue'
import password from '@/pages/Password.vue'
import home from '@/pages/Home.vue'
import commo from '@/pages/Commo.vue'
import appCenter from '@/pages/AppCenter.vue'
import courses from '@/pages/Courses.vue'
import registration from '@/pages/Registration.vue'
import node from '@/pages/Node.vue'
import message from '@/pages/Message.vue'
import groups from '@/pages/Groups.vue'
import cloudDisk from '@/pages/CloudDisk.vue'
import contacts from '@/pages/Contacts.vue'
import logoutConfirm from '@/pages/dialog/LogoutConfirm.vue'
import forgotPassword from '@/pages/dialog/ForgotPassword.vue'
import passwordChangeSuccessfully from '@/pages/dialog/PasswordChangeSuccessfully.vue'
import ChangePhoneNumber from '@/pages/dialog/changePhoneNumber.vue'
import AddUnitf from '@/pages/dialog/addUnitf.vue'
import AddUnits from '@/pages/dialog/addUnits.vue'
const router = createRouter({
    history:createWebHashHistory(),//路由器的工作模式
    routes:[//一个一个的路由规则
        
        {
            path:'/Account',
            component:account,
            redirect: '/Account/basicInformation', 
            children:[
                 
                {
                path:'basicInformation',
                component:BasicInformation,
                children:[
                    {
                        path:'changePhoneNumber',
                        component:ChangePhoneNumber
                    },
                    {
                        path:'addUnitf',
                        component:AddUnitf,
                        children:[
                            {
                                path:'addUnits',
                                component:AddUnits
                        }
                    ]
                    }
                ]
                },
                {
                    path:'ChangeAvatar',
                    component:changeAvatar
                }
                ,
                {
                    path:'DeleteAccount',
                    component:deleteAccount,
                    children:[
                        {
                            path:'LogoutConfirm',
                            component:logoutConfirm
                        }
                    ]
                }
                ,
                {
                    path:'Language',
                    component:language
                }
                ,
                {
                    path:'Password',
                    component:password,
                    children:[
                        {
                            path:'ForgotPassword',
                            component:forgotPassword
                        }
                        ,
                        {
                            path:'PasswordChangeSuccessfully',
                            component:passwordChangeSuccessfully
                        }
                    ]
                }
                
            ]
        }
        ,
        {
            path:'/Home',
            component:home
        }
        ,
        {
            path:'/AppCenter',
            component:appCenter
        }
        ,
        {
            path:'/CloudDisk',
            component:cloudDisk
        }
        ,
        {
            path:'/Commo',
            component:commo
        }
        ,
        {
            path:'/Contacts',
            component:contacts
        }
        ,
        {
            path:'/Courses',
            component:courses
        }
        ,
        {
            path:'/Groups',
            component:groups
        }
        ,
        {
            path:'/Message',
            component:message
        }
        ,
        {
            path:'/Node',
            component:node
        }
        ,
        {
            path:'/Registration',
            component:registration
        }

    ]
})
export default router //暴露出去router