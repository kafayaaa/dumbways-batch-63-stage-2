import express from "express";
import productRouter from "./routes/product-route";
import orderRouter from "./routes/order-route";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/cart", productRouter);
app.use("/api/cart", orderRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
