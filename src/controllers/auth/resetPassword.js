import { db } from '../../models/index.js';
import { RESPONSE, verify_token, hash_password } from '../../helpers/index.js';

const reset_password = async (req, res) => {
    try {
        const { token, password, confirm_password } = req.body;

        if (!token) {
            return RESPONSE.error(res, 9000, 422);
        }

        if (password !== confirm_password) {
            return RESPONSE.error(res, 1006, 422);
        }

        const decoded = verify_token(token);
        if (!decoded) {
            return RESPONSE.error(res, 1017, 401);
        }

        const user = await db.users.findOne({
            where: {
                reset_password_token: token,
                id: decoded.id
            }
        });

        if (!user) {
            return RESPONSE.error(res, 1017, 401);
        }

        if (user.reset_password_expires < Date.now()) {
            return RESPONSE.error(res, 1017, 401);
        }

        await db.users.update(
            {
                password: hash_password(password),
                reset_password_token: null,
                reset_password_expires: null
            },
            {
                where: { id: user.id }
            }
        );

        return RESPONSE.success(res, 1008);
    } catch (error) {
        console.error('Reset password error:', error);
        return RESPONSE.error(res, 9999, 500, error);
    }
};

export { reset_password };
