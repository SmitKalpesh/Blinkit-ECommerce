import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js"

const generatedRefreshToken= async(userId)=>{
    const token = await jwt.sign( {id:userId},
        process.env.SECRET_KEY_REFRESH_TOKEN,
        {expiresIn:'14d'}
    )
  
    const UpdaterefreshToken = await userModel.updateOne(
        { _id:userId},
        {
            refresh_token :token
        }
    )
    return token
}

export default generatedRefreshToken