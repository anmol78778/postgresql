import { PrismaClient } from "@prisma/client";
import { prisma } from "../configs/db.js";


export const createProduct = async (req,res) => {
    try{
        const {name,price}=req.body;

        if(!name || price===undefined){
            return res.status(400).json({message:"Name and price are required"});
        }

        const product = await prisma.product.create({
            data:{
                name,
                price:Number(price)
            }
        })
        res.status(201).json(product);
    }catch(error){
        console.error("Error creating product:", error);
        return res.status(500).json({message:"Internal server error"});
    }
}

export const getProducts = async (req,res) => {
    try{
           const products=await prisma.product.findMany()

           return res.status(200).json(products)
    }catch(error){
        console.error("Error fetching products:", error);
        return res.status(500).json({message:"Internal server error"});
    }
}

export const getProductById = async (req,res) => {
    try{
          const id = Number(req.params.id);
          const product = await prisma.product.findUnique({
            where:{id}
          });

          if(!product){
            return res.status(400).json({message:"Product not found"});
          }
          return res.status(200).json(product);
    }catch(error){
        console.error("Error fetching product:", error);
        return res.status(500).json({message:"Internal server error"});
    }
}

