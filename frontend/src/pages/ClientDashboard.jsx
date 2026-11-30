import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ComingSoonModal from "../components/ui/ComingSoonModal";

const ClientDashboard = () => {
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    return (
        <DashboardLayout role="client" showFooter={true}>
            <h1 style={{color: 'white'}}>Bienvenido a Lounge Cafe</h1>
            <p style={{color: '#ccc', marginBottom: '30px'}}>¿Qué te gustaría pedir hoy?</p>

            <div style={{background: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '10px', textAlign: 'center', color: 'white'}}>
                <h2>Promoción del Día ☕ + 🥐</h2>
                <p>Café Latte + Medialuna por solo $5.00</p>
                <button
                    type="button"
                    className="btn-primary"
                    style={{marginTop: '15px'}}
                    onClick={() => setIsOrderModalOpen(true)}
                >
                    Pedir Ahora
                </button>
            </div>

            <ComingSoonModal
                isOpen={isOrderModalOpen}
                onClose={() => setIsOrderModalOpen(false)}
                featureName="Pedidos Online"
                description="Muy pronto podrás realizar pedidos de promociones y productos directamente desde tu panel de cliente."
            />
        </DashboardLayout>
    );
};

export default ClientDashboard;