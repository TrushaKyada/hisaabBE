import { db } from '../../models/index.js';
import config from '../../config/config.js';
import { RESPONSE, verify_token, create_verification_token, hash_password } from '../../helpers/index.js';
import { send_password_reset_email } from '../../helpers/email_service.js';

const forgot_password = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await db.users.findOne({
            where: { email: email.toLowerCase() }
        });

        if (!user || !user.is_active) {
            return RESPONSE.success(res, 1007);
        }

        const reset_token = create_verification_token({
            id: user.id,
            email: user.email
        });

        await db.users.update(
            {
                reset_password_token: reset_token,
                reset_password_expires: Date.now() + Number(config.jwt.verification_time)
            },
            {
                where: { id: user.id }
            }
        );

        await send_password_reset_email(user, reset_token);

        return RESPONSE.success(res, 1007);
    } catch (error) {
        console.error('Forgot password error:', error);
        return RESPONSE.error(res, 9999, 500, error);
    }
};

export { forgot_password };
