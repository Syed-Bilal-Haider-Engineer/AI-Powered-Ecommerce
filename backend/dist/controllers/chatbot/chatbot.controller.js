import ai from "../../config/ai.config.js";
import { HTTPSTATUS } from "../../config/http.config.js";
const chatbotController = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(HTTPSTATUS.BAD_REQUEST).json({
                success: false,
                message: "Message is required",
            });
        }
        if (!ai) {
            return res.status(HTTPSTATUS.SERVICE_UNAVAILABLE).json({
                success: false,
                message: 'Chat assistant is not configured on this deployment.',
            });
        }
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: message,
        });
        console.info("response", response);
        return res.status(HTTPSTATUS.OK).json({
            success: true,
            response: response.text,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: error.message,
        });
    }
};
export default chatbotController;
//# sourceMappingURL=chatbot.controller.js.map