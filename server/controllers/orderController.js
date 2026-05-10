import Order from '../models/Order.js';

export async function getAll(req, res) {
  const orders = await Order.find().sort({ created_at: -1 });
  res.json(orders);
}
