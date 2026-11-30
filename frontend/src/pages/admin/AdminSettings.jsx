

import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import ComingSoonModal from "../../components/ui/ComingSoonModal";

export default function AdminSettings() {
    const [isModalOpen, setIsModalOpen] = useState(true);

    return (
        <DashboardLayout role="admin">
            <div className="coming-soon-placeholder-card">
                <h1>Configuración del Sistema</h1>
                <p>
                    Desde este panel podrás ajustar reglas de puntos, horarios promocionales y parámetros generales del local.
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
                featureName="Configuración del Sistema"
                description="El panel de configuración avanzada para administradores está en desarrollo y se habilitará en una próxima actualización."
            />
        </DashboardLayout>
    );
}