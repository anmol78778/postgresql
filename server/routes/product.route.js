import express from "express";
import { createCategory, createProduct, deleteProduct, filterproduct, getProdStats, getProductById, getProducts, groupbyPrice, searchProd, updateProduct, updateProductCategories } from "../controllers/product.controller.js";

const productRouter=express.Router();

productRouter.post("/create",createProduct);
productRouter.get("/all",getProducts);
productRouter.get("/get/:id",getProductById);
productRouter.put("/update/:id",updateProduct);
productRouter.delete("/delete/:id",deleteProduct);
productRouter.get("/filter",filterproduct);
productRouter.post("/create-category",createCategory);
productRouter.put("/update-category",updateProductCategories);
productRouter.get("/get-stats",getProdStats);
productRouter.get("/groupby",groupbyPrice);
productRouter.get("/searching",searchProd);

export default productRouter;