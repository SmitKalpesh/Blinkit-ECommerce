import sendEmail from '../config/sendemail.js'
import UserModel from '../models/user.model.js'
import bcryptjs from 'bcryptjs'
import verifyEmailTemplate from '../utils/verifyEmailTemplate.js';
import generatedAccessToken from '../utils/generatedAccessToken.js';
import generatedRefreshToken from '../utils/generatedRefreshToken.js';
import userModel from '../models/user.model.js';
import uploadImageCloudinary from '../utils/uploadImageCloudinary.js';
import generateOtp from '../utils/generateOtp.js';
import forgotPasswordTemplate from '../utils/forgotPasswordTemplate.js'
import jwt from 'jsonwebtoken'




//register user controlller
export async function registerUserController(request, response) {
    try {

        const { name, email, password } = request.body

        if (!name || !email || !password) {
            return response.status(400).json({
                message: "provide name , email and password",
                error: true,
                success: false
            })
        }

        const user = await UserModel.findOne({ email })

        if (user) {
            return response.json({
                message: "already registered email",
                error: true,
                success: false
            })
        }


        const salt = await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(password, salt)

        const payload = {
            name,
            email,
            password: hashPassword
        }

        const newUser = new UserModel(payload)
        const save = await newUser.save()

        const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`

        const verifyEmail = await sendEmail({
            from: 'Blinkit <onboarding@resend.dev>',
            sendTo: email,
            subject: "Verify email from blinkit",
            html: verifyEmailTemplate({
                name,
                url: verifyEmailUrl
            })
        })

        return response.json({
            message: "user registered successfully",
            error: false,
            success: true,
            data: save
        })
    }
    catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//verify email controller

export async function verifyEmailController(request, response) {
    try {
        const { code } = request.body

        const user = await UserModel.findOne({ _id: code })

        if (!user) {
            return response.status(400)({
                message: "Invalid Code",
                error: true,
                success: false
            })
        }

        const updateUser = await UserModel.updateOne({ _id: code }, {
            verify_email: true

        })

        return response.json({
            message: "Verification Complete",
            error: false,
            success: true
        })
    } catch (error) {
        return response.status(500).json({
            messgae: error.message || error,
            error: true,
            success: true
        })

    }
}

//login controller

export async function loginController(request, response) {
    try {

        const { email, password } = request.body

        if(!email || !password){
            return response.status(400).json({
                message:"provide email and password",
                error:true,
                success:false
            })
        }

        const user = await userModel.findOne({ email })

        if (!user) {
            response.status(400).json({
                message: "user not registered",
                error: true,
                success: false
            })
        }

            if(user.status !== "active"){
                return response.status(400).json({
                    message:"Contact to Admin",
                    error:true,
                    success:false
                })
            }

            const checkPassword=await bcryptjs.compare(password,user.password)

            if(!checkPassword){
                return response.status(403).json({
                    message:"check your password",
                    error:true,
                    success:false
                })
            }

            const accesstoken = await generatedAccessToken(user._id)
            const refreshtoken= await generatedRefreshToken(user._id)

            const updateUser=await userModel.findByIdAndUpdate(user?._id,{
                last_login_date:new Date(),

            })


            const cookiesOption = {
            httpOnly : true,
            secure : true,
            sameSite : "None"
        }
        response.cookie('accessToken',accesstoken,cookiesOption)
        response.cookie('refreshToken',refreshtoken,cookiesOption)


            return response.status(200).json({
                message:"login successfull",
                error:false,
                success:true,
                data:{
                    accesstoken,
                    refreshtoken
                }
            })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//logout controller

export async function logoutController(request,response){
    try {

        const userId=request.userId //comming from middleware
         const cookiesOption={
                httpOnly:true,
                secure:true,
                sameSite: "None"
            }
        response.clearCookie("accessToken",cookiesOption)
        response.clearCookie("refreshToken",cookiesOption)

        const removeRefreshToken=await userModel.findByIdAndUpdate(userId,{
            refresh_token:""
        })

        return response.status(200).json({

            message:"Logout Succesfull",
            success:true,
            error:false
        })
    } catch (error) {
        return response.status(500).json({
            message:error.message|| error,
            error:true,
            success:false  
        })
    }
}

//upload user avatar

export async function uploadAvatar(request,response){
    try {

        const userId=request.userId //auth middleware   
        
         const image=request.file // multer middleware

         const upload= await uploadImageCloudinary(image);

    
        const updateUser = await userModel.findByIdAndUpdate(userId,{
            avatar: upload.url
        })

         return  response.json({
            message:"upload profile",
            data:{
                _id:userId,
                avatar : upload.url
            } 
         })
         
    } catch (error) {
        return response.status(500).json({
            message:error.message || error,
            error:true,
            success:false
        })
    }
}
 
//update user details

export async function updateUserDetails(request,response){
    try {

        const userId=request.userId //auth middleware
        const {name,email,mobile,password} = request.body

        let hashPassword=""
        if(password){
            const salt = await bcryptjs.genSalt(10)
            hashPassword = await bcryptjs.hash(password, salt)
        }

        const updateUser=await userModel.updateOne({_id:userId},{
            ...(name && {name: name}),
            ...(email && {email: email}),
            ...(mobile && {mobile: mobile}),
            ...(password &&{password:hashPassword})


        })

        return response.json({
            message:"Updated Successfully",
            error:false,
            success:true,
            data:updateUser
        })
        
    } catch (error) {
        return response.status(500).json({
            message: error.message  || error,
            sucess:false,
            error:true
        })
    }
}

//forgot password when not login

export async function forgotPasswordController(request,response){
        try {
            const {email}= request.body

            const user=await userModel.findOne({email})

            if(!user){
                return response.status(400).json({
                    message:"Email not Registered!",
                    success:false,
                    error:true
                })
            }
            console.log(email)
            const otp=generateOtp()
            const expireTime=new Date() +60 * 60 * 1000

            const update = await userModel.findByIdAndUpdate(user._id,{
                forgot_password_otp:otp,
                forgot_password_expiry: new Date(expireTime).toISOString()
            })


          

            await sendEmail({
                sendTo: email,
                subject:"Forgot Password from Blinkit",
                html: forgotPasswordTemplate({
                    name: user.name,
                    otp:otp
                })
            })

            return response.json({
                message:"Otp Sent",
                error:false,
                success:true
            })
          
        } catch (error) {
            return response.status(500).json({
                message:error.message||error,
                sucess:false,
                error:true
            })
        }
}

//verify forgot password otp

export async function verifyForgotPasswordOtp(request,response){
    try {
        const {email,otp} = request.body

            if(!email || !otp){
                return response.status(400).json({
                    message:"Provide Email and Otp",
                    error:true,
                    success:false
                })
            }
            const user=await userModel.findOne({email})

            if(!user){
                return response.status(400).json({
                    message:"Email not Registered!",
                    success:false,
                    error:true
                })
            }

            const currentTime=new Date().toISOString()
            if(user.forgot_password_expiry<currentTime){
                response.status(400).json({
                    message:"Otp Expired",
                    error:true,
                    success:false
                })
            }

            
            if(otp !== user.forgot_password_otp){
                return response.status(400).json({
                    message:"Invalid Otp",
                    error:true,
                    success:false
                })
            }

            //if otp does not expire
            //otp === user.forgot_password_otp

            const updateUser=await userModel.findByIdAndUpdate(user?._id,{
                forgot_password_otp:"",
                forgot_password_expiry:""
            })

            return response.json({
                message:"Otp Verified",
                error:false,
                success:true
            })






    } catch (error) {
        return response.status(500).json({
            message:error.message ||error,
            success:false,
            error:true
        })
    }
}

//reset the password

export async function resetPassword(request,response){
    try {
        const {email,newPassword,confirmPassword} = request.body

        if(!email || !newPassword || !confirmPassword){
            return response.status(400).json({
                message:"Provide Required Fields",
                error:true,
                success:false
            })
        }

        const user=await userModel.findOne({email})

        if(!user){
            return response.status(400).json({
                message:"Email not Available",
                error:true,
                success:false
            })
        }

        if(newPassword !== confirmPassword){
            return response.status(400).json({
                message:"New Password and Confirm Password Do Not Match !",
                error:true,
                success:false
            })
        }

        const salt = await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(newPassword,salt)

        const update = await userModel.findOneAndUpdate(
            user._id,
            {
                password : hashPassword
            }
        )

        return response.status(200).json({
            message:"Password Changed Successfully!",
            error:false,
            success:true,
            data:update
        })


    } catch (error) {
        return response.status(500).json({
            message:error.message||error,
            success:false,
            error:true
        })
    }
}

//refresh token controller

export async function refreshToken(request,response){
    try {
        
        const refreshToken=request.cookies.refreshToken || request?.header?.authorization?.split(" ")[1]

        if(!refreshToken){
            return response.status(401).json({
                message:"Invalid Token",
                error:true,
                success:false
            })
        }

        const verifyToken =await jwt.verify(refreshToken,process.env.SECRET_KEY_REFRESH_TOKEN)

        if(!verifyToken){
            return response.status(401).json({
                message:"Token is expired",
                sucess:false,
                error:true
            })
        }

        const userId=verifyToken?._id

        const newAccessToken = await generatedAccessToken(userId)

         const cookiesOption = {
            httpOnly : true,
            secure : true,
            sameSite : "None"
         }

        response.cookie('accessToken',newAccessToken,cookiesOption)

        return response.json({
            message:"New Access Token Generated",
            sccuess:true,
            error:false,
            data:{
                accessToken:newAccessToken
            }
        })




    } catch (error) {
        return response.status(500).json({
            message:error.message||error,
            error:true,
            success:false
        })
    }
}

//get logged in user details

export async function userDetails(request,response){
    try {
        const userId=request.userId
        const user=await userModel.findById(userId).select('-password -refresh_token')

        return response.json({
            message:"User Details",
            data:user,
            error:false,
            success:true
        })
    } catch (error) {
        return response.status(500).json({
            message:"Something Went Wrong",
            error:true,
            success:false
        })
    }
}