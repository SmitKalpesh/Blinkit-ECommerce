import axios from "axios";
import { baseURL } from "../common/SummaryApi";

const Axios=axios.create({
    baseURL: baseURL,
    withCredentials:true 
})

//sending accesstoken to header
Axios.interceptors.request.use(
    async(config)=>{
        const accessToken=localStorage.getItem('accessToken')
        if(accessToken){
            config.headers.authorization=`Bearer ${accessToken}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)

//extend lifespan of accesstoken using resfreshtoken
Axios.interceptors.request.use(
    (response)=>{
        return response
    },
    async(error)=>{
        let originalRequest=error.config

        if(error.response.status === 401 && !originalRequest.retry){
            originalRequest.retry=true

            const refreshtoken=localStorage.getItem('refreshToken')
            
            if(refreshtoken){
                const newAccessToken=await refreshAccessToken(refreshtoken)

                if(newAccessToken){
                    originalRequest.headers.authorization=`Bearer ${newAccessToken}`
                    return Axios(originalRequest)
                }

            }

        }

        return Promise.reject(error)
    }
)




const refreshAccessToken=async(resfreshtoken)=>{
    try {
        const response=await Axios({
            ...SummaryApi.refreshToken,
            headers:{
                authorization:`Bearer ${resfreshtoken}`
            }
     } )

        const accessToken=response.data.data.accessToken

        localStorage.setItem('accesstoken',accessToken)

        return accessToken
    } catch (error) {
        console.log(error)
    }
}

export default Axios