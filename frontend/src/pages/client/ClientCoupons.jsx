

import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import ComingSoonModal from "../../components/ui/ComingSoonModal";

export default function ClientCoupons() {
    const [isModalOpen, setIsModalOpen] = useState(true);

    return (
        <DashboardLayout role="client" showFooter={true}>
            <div className="coming-soon-placeholder-card">
                <h1>Beneficios y Cupones</h1>
                <p>
                    Aquí podrás ver tus cupones activos, descuentos exclusivos por nivel y promociones personalizadas.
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
                featureName="Beneficios y Cupones"
                description="Estamos preparando la sección de beneficios y cupones exclusivos para que canjees promociones directamente desde tu cuenta."
            />
        </DashboardLayout>
    );
}