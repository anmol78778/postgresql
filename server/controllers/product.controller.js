import { PrismaClient } from "@prisma/client";
import { prisma } from "../configs/db.js";


export const createProduct = async (req, res) => {
    try {
        const { name, price } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({ message: "Name and price are required" });
        }

        const product = await prisma.product.create({
            data: {
                name,
                price: Number(price)
            }
        })
        res.status(201).json(product);
    } catch (error) {
        console.error("Error creating product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const getProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany()

        return res.status(200).json(products)
    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const getProductById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await prisma.product.findUnique({
            where: { id }
        });

        if (!product) {
            return res.status(400).json({ message: "Product not found" });
        }
        return res.status(200).json(product);
    } catch (error) {
        console.error("Error fetching product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, price } = req.body;

        const product = await prisma.product.update({
            where: { id },
            data: {
                name, price: price === undefined ? undefined : Number(price)
            }
        })

        if (!product) {
            return res.status(400).json({ message: "Product not found" });

        }
        return res.status(200).json({ message: "Product updated", product });
    } catch (error) {
        console.log(error)
        if (error.code === "P2025") {
            return res.status(500).json({ message: "product not found" });
        }
        return res.status(500).json({ message: "failed to update product" });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const product = await prisma.product.delete({
            where: { id }
        })

        return res.status(200).json({ message: "Product deleted", product });

    } catch (error) {
        console.log(error)
        if (error.code === "P2025") {
            return res.status(500).json({ message: "product not found" });
        }
        return res.status(500).json({ message: "failed to delete product" });
    }
}

export const filterproduct = async (req, res) => {
    try {
        const minPrice = Number(req.query.price) || 0
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 6

        const products = await prisma.product.findMany({
            where: {
                price: {
                    gt: minPrice
                }
            },
            orderBy: {
                price: "desc"
            },
            skip: (page - 1) * limit,
            take: limit
        })

        return res.status(200).json(products)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "failed to filterr product" });

    }
}

export const createCategory = async (req, res) => {
    try {
        const { name } = req.body
        if (!name) {
            return res.status(400).json({ message: "Category name is required" })
        }
        const category = await prisma.category.create({
            data: { name }
        })
        return res.status(201).json({ message: "Category added", category })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to add category" })

    }
}

export const updateProductCategories = async (req, res) => {
    try {
        const { productId, categoryId } = req.body
        if (!productId || !categoryId) {
            return res.status(400).json({ message: "CategoryIds and prodId are required" })
        }

        const product = await prisma.product.update({
            where: {
                id: Number(productId)
            },
            data: {
                categories: {
                    connect: categoryId.map((id) => ({
                        id: Number(id)
                    }))
                }
            },

            include: {
                categories: true
            }
        })
        return res.status(200).json(product)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to update prod category" })
    }
}

export const getProdStats = async (req, res) => {
    try {
        const stats = await prisma.product.aggregate({
            _count: {
                id: true
            },
            _avg: {
                price: true
            },
            _max: {
                price: true
            },
            _min: {
                price: true
            },
            _sum: {
                price: true
            }
        })

        return res.status(200).json(stats)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "failed to fetch stats" })
    }
}

export const groupbyPrice = async (req, res) => {
    try {
        const resu = await prisma.product.groupBy({
            by: ["price"],
            _count: {
                id: true
            },
            orderBy: {
                price: "asc"
            }

        })

        return res.status(200).json(resu)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "failed to fetch result" })
    }
}

export const searchProd = async (req, res) => {
    try {
        const {name} = req.query
        if (!name || !name.trim()) {
            return res.status(400).json({ message: "Prod name is reequired" })

        }
        const product = await prisma.product.findMany({
            where: {
                name: {
                    contains: name.trim(),
                    mode: "insensitive"
                }
            }
        })
        return res.status(200).json(product)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "failed to search prod" })
    }
}