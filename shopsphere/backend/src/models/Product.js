import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true},description:String,price:{type:Number,required:true,min:0},category:{type:String,required:true},imageUrl:String,owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},stock:{type:Number,default:0}},{timestamps:true});
export default mongoose.model('Product',schema);
