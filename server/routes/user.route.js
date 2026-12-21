
import express from "express";

import {
  getCurrentUser,
  getCreditBalance,
  getTransactionHistory
} from "../controllers/user.controller.js";

import isAuth from "../middlewares/isAuth.js";

const userRouter = express.Router();

userRouter.get("/current-user", isAuth, getCurrentUser);

userRouter.get("/credits", isAuth, getCreditBalance);

userRouter.get("/transactions", isAuth, getTransactionHistory);

export default userRouter;
