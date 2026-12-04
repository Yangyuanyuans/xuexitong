import request from './request'
export const changePasswordApi = (data)=>{
    return request.post('/changePassword',data)
}
export const yanzhengma = (data) =>{
    return request.post('/fasongyanzhengma',data)
}
export const mima = (data) =>{
    return request.post('/mima',data)
}
export const ziliao = (data) =>{
    return request.post('/ziliao',data)
}
export const changePhoneNumber = (data) =>{
    return request.post('/changePhoneNumber',data)
}