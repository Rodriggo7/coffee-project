import ProductService from '../services/ProductServices.js';

class ProductController {

    async getAll(req, res) {
        try {
            const products = await ProductService.getAll();
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        try {
            const newProduct = await ProductService.create(req.body);
            res.status(201).json({
                msg: "Producto creado con éxito",
                product: newProduct
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const updatedProduct = await ProductService.update(id, req.body);

            if (!updatedProduct) {
                return res.status(404).json({ msg: "Producto no encontrado" });
            }

            res.status(200).json({
                msg: "Producto actualizado",
                product: updatedProduct
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedProduct = await ProductService.delete(id);

            if (!deletedProduct) {
                return res.status(404).json({ msg: "Producto no encontrado" });
            }

            res.status(200).json({ msg: "Producto eliminado correctamente" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new ProductController();