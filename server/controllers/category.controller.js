import categoryModel from "../models/category.model.js";
import productModel from "../models/product.model.js";
import SubCategoryModel from "../models/subCategory.model.js";

export const addCategoryController=async (request,response)=>{
        try {

        const {name,image}= request.body

        if(!name || !image){
            return response.status(500).json({
                message:"Enter required fields",
                error:true,
                success:false
            })
        }

        const addCategoy= new categoryModel({
            name,
            image
        })

        const saveCategory=await addCategoy.save()

        if(!saveCategory){
            return response.status(500).json({
                message:"Not Created",
                error:false,
                success:true
            })
        }

        return response.status(200).json({
            message:"Added Successfully",
            data:saveCategory,
            success:true,
            error:false
        })
            
        } catch (error) {
            return response.status(500).json({
                message:error.message||error,
                success:false,
                error:true
            })
        }
}

export const getCategoryController=async(request,response)=>{
    try {
        
        const data = await categoryModel.find().sort({ name: 1 });
        return response.json({
            data:data,
            error:false,
            success:true
        })
    } catch (error) {
        return response.status(500).json({
            message:error.message || error,
            success:false,
            error:true
        })
    }
}

export const updateCategoryController=async(request,response)=>{
    try {
        const {_id,name,image}=request.body

        const update=await categoryModel.updateOne({
            _id:_id
        },{
            name,
            image,
        })

        return response.status(200).json({
            message:"Updated Successfully",
            success:true,
            errror:false,
            data:update
        })

    } catch (error) {
        return response.status(500).json({
            message:error.message || error,
            error:true,
            success:false
        })
    }
}

export const deleteCategoryController=async(request,response)=>{
    try {

        const {_id}=request.body

        const checkSubCategory=await SubCategoryModel.find({
            category:{
                "$in" :[_id]
            }
        }).countDocuments()

        const checkProduct=await productModel.find({
            category:{
                "$in" :[_id]
            }
        }).countDocuments()

        if(checkSubCategory >0 || checkProduct > 0){
            return response.status(400).json({
                message:"Category can't be deleted",
                success:false,
                error:true
            })
        }

        const deleteCategory=await categoryModel.deleteOne({_id:_id})

        return response.status(200).json({
            message:"Deleted Category Successfully",
            success:true,
            error:false,
            data:deleteCategory
        })


        
    } catch (error) {
        return response.status(500).json({
            message:error.message || error,
            error:true,
            succes:false
        })
    }
}