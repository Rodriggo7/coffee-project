import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
    // Ej: "Café simple gratis" [cite: 276]
  },
  description: { 
    type: String 
  },
  costPoints: { 
    type: Number, 
    required: true 
    // Ej: 70 [cite: 278]
  },
  category: {
    type: String,
    enum: [ 'cafetería', 'bebida', 'pasteleria', 'descuento']
  },
  isActive: { 
    type: Boolean, 
    default: true 
  }
});

export default mongoose.model('Reward', rewardSchema);