import React, { useState, useMemo } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useProducts } from "../../context/ProductContext";
import CategoryBar from "../../components/ui/CategoryBar";
import MenuRow from "../../components/ui/MenuRow";
import ComingSoonModal from "../../components/ui/ComingSoonModal";

export default function ClientMenu() {
    const { products } = useProducts();
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedProduct, setSelectedProduct] = useState(null);

    // 1. Categorías Dinámicas
    const categories = useMemo(() => {
        const cats = products.map(p => p.category);
        return [...new Set(cats)];
    }, [products]);

    // 2. Filtrado
    const filteredProducts = activeCategory === 'all' 
        ? products 
        : products.filter(p => p.category === activeCategory);

    // 3. Lógica de Canje (modal Próximamente hasta habilitar flujo completo)
    const handleRedeem = (product) => {
        setSelectedProduct(product);
    };

    const selectedPoints = selectedProduct
        ? selectedProduct.pointsPrice || selectedProduct.price * 100
        : 0;

    return (
        <DashboardLayout role="client" showFooter={true}>
            <div style={{maxWidth: '800px', margin: '0 auto'}}>
                
                <h1 style={{color: 'white', marginBottom: '10px'}}>Carta de Canje</h1>
                <p style={{color: '#ccc', marginBottom: '30px'}}>
                    Elige tus premios favoritos.
                </p>

                {/* Barra Sticky */}
                <div style={{marginBottom: '10px', '--sticky-offset': '68px'}}>
                    <CategoryBar 
                        categories={categories} 
                        activeCategory={activeCategory} 
                        onSelectCategory={setActiveCategory} 
                    />
                </div>

                {/* Lista de Productos (Modo Cliente: muestra precio en puntos) */}
                <div className="menu-list-container" style={{paddingTop: 0}}>
                    {filteredProducts.map(product => (
                        <MenuRow 
                            key={product.id} 
                            product={product} 
                            mode="client"
                            onAction={handleRedeem}
                        />
                    ))}
                </div>

            </div>

            <ComingSoonModal
                isOpen={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct(null)}
                featureName="Canje de Puntos"
                description={
                    selectedProduct
                        ? `El canje directo de "${selectedProduct.name}" (${selectedPoints} pts) desde la carta web estará disponible muy pronto.`
                        : undefined
                }
            />
        </DashboardLayout>
    );
}