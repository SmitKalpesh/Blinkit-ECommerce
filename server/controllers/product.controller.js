import productModel from "../models/product.model.js"

export const createProductController=async(request,response)=>{
    try {
        const {  name,image,category,subCategory,unit,stock,price,discount,description, more_details}=request.body

        if( !name || !image[0] || !category[0] || !subCategory[0] || !unit ||  !price  || !description){
            return response.status(400).json({
                message:"Enter required fields",
                error:true,
                success:false
            })
        }

        const product=new productModel({
                name,image,category,subCategory,unit,stock,price,discount,description, more_details
        })

        const saveProduct=await product.save()

         if(!saveProduct){
            return response.status(500).json({
                message:"Not Created",
                error:false,
                success:true
            })
        }

        return response.status(200).json({
            message:"Product Created Successfully",
            data:saveProduct,
            success:true,
            error:false
        })
    } catch (error) {
        return response.status(500).json({
            message:error.message || error,
            error:true,
            success:false
        })
    }
}

export const getProductController=async(request,response)=>{
    try {

        let {page,limit,search}=request.body
        
        if(!page){
            page=1
        }

        if(!limit){
            limit=15
        }

        const query=search?{
                $text : {
                    $search : search
                }
        }:{}

        const skip=(page-1) * limit 

        const [data,totalCount]=await Promise.all([

            productModel.find(query).sort({createdAt:-1}).skip(skip).limit(limit),
            productModel.countDocuments(query)
        ])
        
        return response.json({
            message:"Product Data",
            success:true,
            eror:false,
            totalCount:totalCount,
            totalNoPages:Math.ceil(totalCount/limit),
            data:data
        })
        
    } catch (error) {
        return response.status(500).json({
            message:error.message|| error,
            success:false,
            error:false
        })
    }
}

export const getProductByCategory=async(request,response)=>{

    try {
        const {id}=request.body

        if(!id){
            return response.status(400).json({
                message:"Provide Id",
                success:false,
                error:true
            })
        }

        const product=await productModel.find({
            category:{$in:id}
        }).limit(15)

        return response.status(200).json({
            message:"Category Product List",
            error:false,
            success:true,
            data:product
        })
    } catch (error) {
        return response.status(500).json({
            message:error.message|| error,
            error:true,
            success:false
        })
    }
}