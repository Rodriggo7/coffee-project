
import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import ComingSoonModal from "../../components/ui/ComingSoonModal";

export default function ClientFavorites() {
    const [isModalOpen, setIsModalOpen] = useState(true);

    return (
        <DashboardLayout role="client" showFooter={true}>
            <div className="coming-soon-placeholder-card">
                <h1>Mis Favoritos</h1>
                <p>
                    Guarda tus cafés y productos preferidos para acceder y canjearlos más rápido en cada visita.
                </p>
                <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setIsModalOpen(true)}
                >
                    Ver estado de implementación
                </button>
            </div>

            <ComingSoonModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                featureName="Productos Favoritos"
                description="Muy pronto podrás marcar tus cafés y productos preferidos para tenerlos siempre a mano en tu perfil."
            />
        </DashboardLayout>
    );
}