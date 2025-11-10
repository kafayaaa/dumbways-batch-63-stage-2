import express from "express";
import productRouter from "./routes/product-route";
import orderRouter from "./routes/order-route";
import transferRouter from "./routes/transfer-points";
import supplierRouter from "./routes/supplier-stocks";
import authRouter from "./routes/auth";
import corsMiddleware from "./middleware/cors";
import sessionMiddleware from "./middleware/session";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(corsMiddleware);
app.use(sessionMiddleware);
app.use("/api/v1/cart", productRouter);
app.use("/api/v1/cart", orderRouter);
app.use("/api/v1", transferRouter);
app.use("/api/v1", supplierRouter);
app.use("/api/v1/auth", authRouter);

app.use((err: any, req: any, res: any, next: any) => {
  console.log(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Internal Server Error" });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
