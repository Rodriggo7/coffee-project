import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  price: { 
    type: Number, 
    required: true 
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  category: { 
    type: String, 
    required: true,
    enum: [ 'cafeteria', 'bebidas', 'pasteleria', 'grano', 'postres', 'otros']
  },
  imageUrl: { 
    type: String 
  },
  
  // --- PUNTOS VALUE ---
  basePoints: { 
    type: Number, 
    required: true,
    default: 0 
    // Ej: Café = 5, Latte = 8, Torta = 10 [cite: 21, 23]
  },

  // Puntos que CUESTA canjearlo (Ej: para llevárselo gratis son 350 pts)
  pointsPrice: {
    type: Number,
    default: 0 
  },
  
  isAvailable: { 
    type: Boolean, 
    default: true 
  }
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);