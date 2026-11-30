import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  type: { 
    type: String, 
    enum: ['earn', 'redeem'], // 'earn' = ganar (compra), 'redeem' = gastar (canje) [cite: 243]
    required: true 
  },
  source: { 
    type: String, 
    enum: ['purchase', 'bonus_app', 'manual_adjustment', 'reward_redemption'],
    required: true 
  },
  pointsChange: { 
    type: Number, 
    required: true 
    // Puede ser positivo (+12) o negativo (-70)
  },
  description: { 
    type: String 
    // Ej: "Compra: Latte + Cookie" o "Canje: Café Gratis"
  },
  metadata: {
    // Info extra opcional (si pagó con app, ID de tienda, etc.) [cite: 256]
    paymentMethod: String,
    itemsCount: Number
  }
}, {
  timestamps: true
});

export default mongoose.model('Transaction', transactionSchema);