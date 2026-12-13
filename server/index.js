import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/db.js";
import productRouter from "./routes/product.route.js";
import userRouter from "./routes/user.route.js";
import orderRouter from "./routes/order.route.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
}
);

app.use("/product", productRouter);

app.use("/user",userRouter)

app.use("/order",orderRouter)
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDb()
});