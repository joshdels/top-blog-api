import express from "express"
import jwt from "jsonwebtoken"
import { authRouter } from "./src/routes/authRouter.js";

const app = express();
const port = 3000;

app.use("/auth", authRouter)

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`App listening on port ${port}`);
});
