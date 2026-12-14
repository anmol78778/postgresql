import express from 'express'
import { createProfile, createUser, getUserWithOrders, getUserWithProfile } from '../controllers/user.controller.js'

const userRouter=express.Router()

userRouter.post("/create",createUser)
userRouter.get("/all",getUserWithOrders)
userRouter.post("/create-profile",createProfile)
userRouter.get("/all-profile",getUserWithProfile)

export default userRouter