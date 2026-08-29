import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { AppError } from './../utils/app-error.js';
export const errorHandler = (error, _req, res, _next) => {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message,
            errorCode: error.errorCode,
        });
    }
    if (error instanceof Error) {
        console.error(error.message);
    }
    else {
        console.error(error);
    }
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
        message: 'Internal Server Error',
        errorCode: ErrorCodeEnum.INTERNAL_SERVER_ERROR,
    });
};
//# sourceMappingURL=errorHandler.middleware.js.map