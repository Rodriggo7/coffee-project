import Transaction from '../models/Transaction.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Reward from '../models/Reward.js';
import LOYALTY_RULES from '../config/loyalty_rules.js';

class LoyaltyService {

    // 1. ACUMULAR PUNTOS (COMPRA)
    async accumulatePoints(userId, products, paymentMethod) {
        const user = await User.findById(userId);
        if (!user || !user.isActive) {
            throw new Error('Usuario no encontrado');
        }

        const items = products.map((item) => {
            if (typeof item === 'string') {
                return { id: item, quantity: 1 };
            }
            const id = item?.productId || item?._id || item?.id;
            const quantity = Number(item?.quantity) > 0 ? Math.floor(Number(item.quantity)) : 1;
            return { id, quantity };
        });

        if (items.some((item) => !item.id)) {
            throw new Error('Cada producto debe incluir un ID válido');
        }

        const uniqueIds = [...new Set(items.map((item) => String(item.id)))];
        const dbProducts = await Product.find({ _id: { $in: uniqueIds }, isAvailable: true });
        const productMap = new Map(dbProducts.map((p) => [String(p._id), p]));

        if (productMap.size !== uniqueIds.length) {
            throw new Error('Uno o más productos no existen o no están disponibles');
        }

        let totalPoints = items.reduce((acc, item) => {
            const dbProduct = productMap.get(String(item.id));
            return acc + (dbProduct.basePoints || 0) * item.quantity;
        }, 0);

        const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

        // Aplicar bonus por pago con app (+20%)
        if (paymentMethod === 'app') {
            totalPoints = Math.round(totalPoints * LOYALTY_RULES.APP_PAYMENT_MULTIPLIER);
        }

        await Transaction.create({
            userId: user._id,
            type: 'earn',
            source: 'purchase',
            pointsChange: totalPoints,
            description: `Compra de ${totalItemsCount} items`,
            metadata: { paymentMethod, itemsCount: totalItemsCount }
        });

        user.points += totalPoints;
        user.levelProgress.pointsLast6Months += totalPoints;
        user.levelProgress.visitsLast6Months += 1;

        this.checkLevelUp(user);

        await user.save();
        return { newPoints: user.points, earned: totalPoints, level: user.level };
    }

    // 2. CANJEAR PUNTOS (PREMIOS O PRODUCTOS CANJEABLES)
    async redeemReward(userId, { rewardId, productId, reward } = {}) {
        const user = await User.findById(userId);
        if (!user || !user.isActive) {
            throw new Error('Usuario no encontrado');
        }

        let itemName = '';
        let costPoints = 0;

        const targetRewardId = rewardId || reward?._id || reward?.id;
        if (targetRewardId) {
            const dbReward = await Reward.findOne({ _id: targetRewardId, isActive: true });
            if (dbReward) {
                itemName = dbReward.name;
                costPoints = dbReward.costPoints;
            }
        }

        if (!itemName && (productId || targetRewardId)) {
            const dbProduct = await Product.findOne({
                _id: productId || targetRewardId,
                isAvailable: true
            });
            if (dbProduct && dbProduct.pointsPrice > 0) {
                itemName = dbProduct.name;
                costPoints = dbProduct.pointsPrice;
            }
        }

        if (!itemName || costPoints <= 0) {
            throw new Error('Premio o producto canjeable no encontrado');
        }

        if (user.points < costPoints) {
            throw new Error(`Saldo insuficiente. Necesitas ${costPoints} puntos.`);
        }

        user.points -= costPoints;

        await Transaction.create({
            userId: user._id,
            type: 'redeem',
            source: 'reward_redemption',
            pointsChange: -costPoints,
            description: `Canje: ${itemName}`
        });

        await user.save();
        return { newPoints: user.points, reward: itemName, costPoints };
    }

    // 3. CALCULAR NIVEL
    checkLevelUp(user) {
        const currentPoints = user.levelProgress.pointsLast6Months;
        const visits = user.levelProgress.visitsLast6Months;

        if (currentPoints >= LOYALTY_RULES.LEVELS.AMBASSADOR_THRESHOLD || visits >= 30) {
            user.level = 'embajador';
        } else if (currentPoints >= LOYALTY_RULES.LEVELS.FAN_THRESHOLD || visits >= 12) {
            user.level = 'fan';
        } else {
            user.level = 'amigo';
        }
    }
}

export default new LoyaltyService();