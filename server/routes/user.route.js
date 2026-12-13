import express from 'express'
import { createProfile, createUser, getUserWithOrders } from '../controllers/user.controller.js'

const userRouter=express.Router()

userRouter.post("/create",createUser)
userRouter.get("/all",getUserWithOrders)
userRouter.post("/create-profile",createProfile)

export default userRouter