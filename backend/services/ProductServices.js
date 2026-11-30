import Product from '../models/Product.js';

class ProductService {
    
    // Obtener todos los disponibles
    async getAll() {
        return await Product.find({ isAvailable: true });
    }

    // Crear producto
    async create(productData) {
        return await Product.create(productData);
    }

    // Actualizar producto
    async update(id, updateData) {
        // { new: true } devuelve el objeto actualizado
        return await Product.findByIdAndUpdate(id, updateData, { new: true });
    }

    // Eliminar (Borrado lógico)
    async delete(id) {
        return await Product.findByIdAndUpdate(id, { isAvailable: false }, { new: true });
    }
}

export default new ProductService();