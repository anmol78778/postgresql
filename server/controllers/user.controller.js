import { prisma } from "../configs/db.js"

export const createUser = async (req, res) => {
    try {
        const { name, email, age } = req.body
        if (!name || !email) {
            return res.status(400).json({ message: "Name and email required" })
        }
        const user = await prisma.user.create({
            data: {
                name, email, age
            }
        })
        return res.status(201).json(user)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to create User" })
    }
}

export const getUserWithOrders = async (req, res) => {
    try {
        const user = await prisma.user.findMany({
            select:{
                name:true,
                email:true,
                order:{
                    select:{
                        id:true,
                        total:true
                    }
                }
            }
        })
        return res.status(200).json(user)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to fetch User" })
    }
}

export const createProfile = async (req, res) => {
    try {
        const { bio, userId } = req.body
        if (!bio || !userId) {
            return res.status(400).json({ message: "Bio and userId  required" })
        }

        const profile = await prisma.profile.create({
            data: {
                bio,
                user: {
                    connect: {
                        id: userId
                    }
                }
            }

        })
        return res.status(201).json(profile)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to create profile" })
    }
}

export const getUserWithProfile = async (req, res) => {
    try {
        const user = await prisma.user.findMany({
            include: {
                profile: true
            }
        })
        return res.status(200).json(user)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Failed to fetch User" })
    }
}