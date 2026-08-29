import { getOrdersQuery, getOrderByIdQuery, getOrderItemsByOrderIdQuery, getOrderCurrentUserQuery, } from '../models/order.model.js';
export const getOrdersService = async () => {
    return getOrdersQuery();
};
export const getOrderByIdService = async (id) => {
    const order = await getOrderByIdQuery(id);
    if (!order) {
        return null;
    }
    const items = await getOrderItemsByOrderIdQuery(id);
    return {
        ...order,
        items,
    };
};
export const getOrdersCurrentUser = async (userId) => {
    return getOrderCurrentUserQuery(userId);
};
//# sourceMappingURL=order.service.js.map