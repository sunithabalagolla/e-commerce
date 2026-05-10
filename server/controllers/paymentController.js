import crypto from 'crypto';
import mongoose from 'mongoose';
import Razorpay from 'razorpay';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

async function deductStockAndCreateOrder(items, orderData, session) {
  for (const item of items) {
    const updated = await Product.findOneAndUpdate(
      { _id: item.product_id, stock: { $gte: item.quantity } },
      { $inc: { stock: -item.quantity } },
      { session, new: true }
    );
    if (!updated) {
      throw new Error(`Insufficient stock for product "${item.name || item.product_id}"`);
    }
  }

  const [order] = await Order.create([orderData], { session });
  return order;
}

async function emitStockUpdate(req, items) {
  console.log('[socket] emitStockUpdate called, product_ids:', items.map((i) => i.product_id));
  const io = req.app.get('io');
  if (!io) { console.log('[socket] io not found on app'); return; }
  const productIds = items.map((i) => i.product_id).filter(Boolean);
  if (!productIds.length) { console.log('[socket] no valid productIds, skipping emit'); return; }
  const updated = await Product.find({ _id: { $in: productIds } });
  console.log('[socket] found', updated.length, 'products after stock deduction');
  const payload = updated.map((p) => ({ id: p._id.toString(), stock: p.stock }));
  console.log('[socket] emitting stock_updated:', payload);
  io.emit('stock_updated', payload);
}

export async function createOrder(req, res) {
  const { amount, currency } = req.body;
  if (!amount || !currency) {
    return res.status(400).json({ error: 'amount and currency are required' });
  }

  try {
    const order = await razorpay.orders.create({
      amount: Math.round(amount),
      currency,
      receipt: `receipt_${Date.now()}`,
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch {
    res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
}

export async function verify(req, res) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderData) {
    return res.status(400).json({ error: 'Missing payment verification fields' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ error: 'Invalid payment signature' });
  }

  const { user, items, totalAmount } = orderData;

  const session = await mongoose.startSession();
  session.startTransaction();
  let order;

  try {
    order = await deductStockAndCreateOrder(
      items,
      {
        user: { name: user.name, email: user.email },
        items,
        totalAmount,
        status: 'paid',
        razorpay_order_id,
        razorpay_payment_id,
      },
      session
    );
    await session.commitTransaction();
  } catch (err) {
    await session.abortTransaction();
    return res.status(400).json({ error: err.message });
  } finally {
    session.endSession();
  }

  // Socket emit is outside the transaction block — a failure here never affects the response
  emitStockUpdate(req, items).catch((err) =>
    console.error('[socket] emitStockUpdate error:', err.message)
  );

  res.json({ success: true, orderId: order._id });
}

export async function codOrder(req, res) {
  console.log('[order] codOrder called, body:', JSON.stringify(req.body));
  const { user, items, totalAmount } = req.body;
  if (!user || !items || !totalAmount) {
    return res.status(400).json({ error: 'Missing order fields' });
  }

  const session = await mongoose.startSession();
  session.startTransaction();
  let order;

  try {
    order = await deductStockAndCreateOrder(
      items,
      {
        user: { name: user.name, email: user.email },
        items,
        totalAmount,
        status: 'cod_pending',
      },
      session
    );
    await session.commitTransaction();
  } catch (err) {
    console.error('[order] transaction failed:', err.message);
    await session.abortTransaction();
    return res.status(400).json({ error: err.message });
  } finally {
    session.endSession();
  }

  console.log('[order] about to emit stock update');
  // Socket emit is outside the transaction block — a failure here never affects the response
  emitStockUpdate(req, items).catch((err) =>
    console.error('[socket] emitStockUpdate error:', err.message)
  );

  res.json({ success: true, orderId: order._id });
}
