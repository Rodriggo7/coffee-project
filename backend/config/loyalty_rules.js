// Exportamos un objeto constante, no una función.

const LOYALTY_RULES = {
    // Reglas de Expiración
    POINTS_EXPIRATION_MONTHS: 12,      // [cite: 453]
    INACTIVE_ACCOUNT_MONTHS: 6,        // [cite: 454]

    // Multiplicadores y Bonus
    APP_PAYMENT_MULTIPLIER: 1.20,      // +20% si paga con app [cite: 455]
    HAPPY_HOUR_MULTIPLIER: 2,          // x2 en horarios especiales [cite: 443]

    // Niveles (Puntos requeridos en 6 meses) [cite: 411]
    LEVELS: {
        FAN_THRESHOLD: 15000,
        AMBASSADOR_THRESHOLD: 50000
    },

    // Puntos Base por Categoría (Referencia rápida) [cite: 146, 148]
    BASE_POINTS: {
        CAFE_SIMPLE: 5,
        LATTE: 8,
        ESPECIALIDAD: 12,
        PASTELERIA_PREMIUM: 10
    }
};

export default LOYALTY_RULES;