import {Router} from "express"
import { createProductController, getProductByCategory, getProductController } from "../controllers/product.controller.js"
import auth from "../middleware/auth.js"

const ProductRouter=Router()

ProductRouter.post("/create",auth,createProductController)
ProductRouter.post("/get",getProductController)
ProductRouter.post("/get-product-by-category",getProductByCategory)

export default ProductRouter