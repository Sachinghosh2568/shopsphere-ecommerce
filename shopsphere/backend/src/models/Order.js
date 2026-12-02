import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},seller:{type:mongoose.Schema.Types.ObjectId,ref:'User'},name:String,price:Number,quantity:Number}],total:Number,paymentId:String,razorpayOrderId:String,status:{type:String,default:'paid'}},{timestamps:true});
export default mongoose.model('Order',schema);
