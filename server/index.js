import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware (Crucial para que Vercel hable con el Backend)
app.use(cors());
app.use(express.json());

// 1. Conexión a MongoDB (Usa tu string de conexión de Atlas aquí o en .env)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🟢 Conectado a MongoDB'))
  .catch(err => console.error('🔴 Error de conexión:', err));

// 2. Modelo de Producto (Schema)
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  category: String
});

const Product = mongoose.model('Product', productSchema);

// 3. Rutas
// GET: Obtener todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Crear producto (para poblar la base de datos inicialmente)
app.post('/api/products', async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});