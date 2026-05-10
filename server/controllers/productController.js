import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Product from '../models/Product.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '..', 'uploads');

function buildImageUrl(filename) {
  const base = process.env.SERVER_URL || `http://localhost:${process.env.PORT || 5000}`;
  return `${base}/uploads/${filename}`;
}

function deleteLocalImage(imageUrl) {
  if (!imageUrl) return;
  try {
    const filename = path.basename(imageUrl);
    const fullPath = path.join(uploadsDir, filename);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  } catch {}
}

export async function getAll(req, res) {
  const products = await Product.find().sort({ created_at: -1 });
  res.json(products);
}

export async function getById(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch {
    res.status(404).json({ error: 'Product not found' });
  }
}

export async function create(req, res) {
  const { name, description, price, category, stock } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ error: 'name, price, and category are required' });
  }

  const image_url = req.file ? buildImageUrl(req.file.filename) : null;

  const product = await Product.create({
    name,
    description,
    price: parseFloat(price),
    category,
    image_url,
    stock: stock !== undefined ? parseInt(stock) : 0,
  });

  req.app.get('io').emit('product_added', product);
  res.status(201).json(product);
}

export async function update(req, res) {
  const { name, description, price, category, stock } = req.body;

  let product;
  try {
    product = await Product.findById(req.params.id);
  } catch {
    return res.status(404).json({ error: 'Product not found' });
  }
  if (!product) return res.status(404).json({ error: 'Product not found' });

  if (req.file) {
    deleteLocalImage(product.image_url);
    product.image_url = buildImageUrl(req.file.filename);
  }

  if (name !== undefined)        product.name = name;
  if (description !== undefined) product.description = description;
  if (price !== undefined)       product.price = parseFloat(price);
  if (category !== undefined)    product.category = category;
  if (stock !== undefined)       product.stock = parseInt(stock);

  await product.save();
  res.json(product);
}

export async function remove(req, res) {
  let product;
  try {
    product = await Product.findById(req.params.id);
  } catch {
    return res.status(404).json({ error: 'Product not found' });
  }
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const deletedId = product.id;
  deleteLocalImage(product.image_url);
  await product.deleteOne();
  req.app.get('io').emit('product_deleted', { id: deletedId });
  res.json({ message: 'Product deleted' });
}
