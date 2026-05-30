import { checkoutService } from '../services/checkout.service';

export const checkoutController = async (req, res) => {
    const result = await checkoutService(req?.user?.userId, req.body);
    return res.json(result);

};