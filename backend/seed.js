import mongoose from 'mongoose';
import config, { validateConfig } from './config/config.js';
import Product from './models/Product.js';

const products = [
  {
    name: 'Espresso Lounge',
    category: 'cafeteria',
    price: 2.50,
    basePoints: 5,
    pointsPrice: 350,
    stock: 20,
    imageUrl: '/images/menu-1.jpg',
    description: 'Un espresso fuerte y aromático'
  },
  {
    name: 'Cappuccino',
    category: 'cafeteria',
    price: 3.50,
    basePoints: 7,
    pointsPrice: 450,
    stock: 10,
    imageUrl: '/images/menu-3.jpg',
    description: 'Café con espuma de leche'
  },
  {
    name: 'Croissant',
    category: 'pasteleria',
    price: 2.00,
    basePoints: 4,
    pointsPrice: 200,
    stock: 25,
    imageUrl: '/images/menu-4.jpg',
    description: 'Crujiente y mantecoso'
  }
];

const seedDB = async () => {
    try {
        validateConfig();
        await mongoose.connect(config.dbConnection);
        console.log('🔌 Conectado...');

        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log('✅ Datos insertados correctamente');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

seedDB();