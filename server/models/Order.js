import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:       { type: String },
    quantity:   { type: Number, required: true },
    price:      { type: Number, required: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      name:  { type: String, required: true },
      email: { type: String, required: true },
    },
    items:               { type: [itemSchema], required: true },
    totalAmount:         { type: Number, required: true },
    status:              { type: String, enum: ['paid', 'cod_pending', 'cancelled'], default: 'cod_pending' },
    razorpay_order_id:   { type: String },
    razorpay_payment_id: { type: String },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export default mongoose.model('Order', orderSchema);
