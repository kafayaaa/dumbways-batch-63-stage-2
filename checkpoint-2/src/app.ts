import express from "express";
import productRouter from "./routes/product-route";
import orderRouter from "./routes/order-route";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/chart", productRouter);
app.use("/api/chart", orderRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
