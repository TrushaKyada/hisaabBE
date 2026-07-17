import { db } from '../../models/index.js';
import config from '../../config/config.js';
import { RESPONSE, verify_token, create_access_token, create_refresh_token } from '../../helpers/index.js';

const refresh_token = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return RESPONSE.error(res, 9000, 422);
        }

        const decoded = verify_token(refreshToken);
        if (!decoded) {
            return RESPONSE.error(res, 1034, 401);
        }

        const session = await db.userSessions.findOne({
            where: { refreshToken }
        });

        if (!session) {
            return RESPONSE.error(res, 1034, 401);
        }

        if (session.expireTime < Date.now()) {
            return RESPONSE.error(res, 1034, 401);
        }

        const user = decoded;
        delete user.exp;
        delete user.iat;
        const accessToken = create_access_token(user);
        const newRefreshToken = create_refresh_token(user);

        await db.userSessions.update(
            {
                refreshToken: newRefreshToken,
                accessToken: accessToken,
                expireTime: Date.now() + Number(config.jwt.refresh_time)
            },
            {
                where: { id: session.id }
            }
        );

        const responseData = {
            accessToken,
            refreshToken: newRefreshToken,
            user
        };

        return RESPONSE.success(res, 1036, responseData, 200);
    } catch (error) {
        console.error('Refresh token error:', error);
        return RESPONSE.error(res, 9999, 500, error);
    }
};

export { refresh_token };
