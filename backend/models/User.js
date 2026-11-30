import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  phone: {
    type: String,
    default: ''
  },
  role: { 
    type: String, 
    enum: ['admin', 'client'], 
    default: 'client' 
  },
  
  // --- SECCIÓN LOYALTY (lealtad) ---
  points: { 
    type: Number, 
    default: 0 
  },
  level: { 
    type: String, 
    enum: ['amigo', 'fan', 'embajador'], // Según tu doc [cite: 43]
    default: 'amigo' 
  },
  // Para calcular si sube de nivel (se reinicia o evalúa cada 6 meses)
  levelProgress: {
    visitsLast6Months: { type: Number, default: 0 },
    pointsLast6Months: { type: Number, default: 0 }
  },
  isActive: { 
    type: Boolean, 
    default: true 
  }
}, {
  timestamps: true // Crea createdAt y updatedAt automáticamente
});

export default mongoose.model('User', userSchema);