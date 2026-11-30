import LoyaltyService from '../services/LoyaltyService.js';

function resolveTargetUserId(req) {
    const requestedUserId = req.body?.userId;
    if (!requestedUserId) {
        return req.user.id;
    }
    if (String(requestedUserId) !== String(req.user.id) && req.user.role !== 'admin') {
        return null;
    }
    return requestedUserId;
}

class LoyaltyController {

    // POST /api/loyalty/accumulate
    async accumulate(req, res) {
        try {
            const targetUserId = resolveTargetUserId(req);
            if (!targetUserId) {
                return res.status(403).json({ msg: "No autorizado para operar sobre otro usuario" });
            }

            const { products, paymentMethod } = req.body;
            if (!Array.isArray(products) || products.length === 0) {
                return res.status(400).json({ msg: "Debes enviar al menos un producto válido" });
            }

            const result = await LoyaltyService.accumulatePoints(targetUserId, products, paymentMethod);

            res.status(200).json({
                msg: "Puntos acreditados con éxito",
                data: result
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // POST /api/loyalty/redeem
    async redeem(req, res) {
        try {
            const targetUserId = resolveTargetUserId(req);
            if (!targetUserId) {
                return res.status(403).json({ msg: "No autorizado para operar sobre otro usuario" });
            }

            const { rewardId, productId, reward } = req.body;
            if (!rewardId && !productId && !reward?.id && !reward?._id) {
                return res.status(400).json({ msg: "Falta el identificador del premio o producto a canjear" });
            }

            const result = await LoyaltyService.redeemReward(targetUserId, { rewardId, productId, reward });
            res.status(200).json({ msg: "Canje exitoso", data: result });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

export default new LoyaltyController();