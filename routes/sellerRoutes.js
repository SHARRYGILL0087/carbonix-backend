import express from "express";
import sellerController from "../controllers/sellerController.js";

const router = express.Router()

router.post('/post',sellerController.postData)
router.get('/get' , sellerController.get)

export default router