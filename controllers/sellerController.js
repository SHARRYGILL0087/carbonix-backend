import mongoose from "mongoose";
import connectDB from "../db/dbConnect.js";
import SellerRegistration from "../models/sellerData.js";


const sellerController = {
   postData: async (req, res) => {
      const body = req.body
      // console.log(body)
      try {
         await connectDB()
         const newData = new SellerRegistration({...body})
         console.log(newData)
         await newData.save()
         res.status(200).json({msg : "Seller Data Uploaded"})
      } catch (error) {
         console.log(error)
         res.status(500).json({ msg: "Error while posting seller data " })
      }
   },
   get: async (req, res) => {
      res.status(200).json({ msg: "Seller Got" })
   }
}

export default sellerController;