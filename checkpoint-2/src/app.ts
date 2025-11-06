import express from "express";
import userRouter from "./routes/user-route";
import postRouter from "./routes/post-route";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
