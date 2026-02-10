// import mongoose from 'mongoose';

// const productSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
// //   description: {
// //     type: String,
// //     required: true,
// //   },
//   price: {
//     type: Number,
//     required: true,
//   },
//   category: {
//     type: String,
//     required: true,
//   },
//   imageUrl: {
//     type: String,
//     required: true,
//   },
//   publicId: {
//     type: String,
//     required: true,
//   },
// });

// const Product = mongoose.model('Product', productSchema);

// export default Product;
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    mrp: Number,
    savings: String,
    image: {
      url: String,
      public_id: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
