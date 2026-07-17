import { db } from '../../models/index.js';
import config from '../../config/config.js';
import { RESPONSE, create_access_token, compare_password, create_refresh_token } from '../../helpers/index.js';
// login user
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user
        let user = await db.users.findOne({
            where: { email: email.toLowerCase() },
            include: [
                {
                    model: db.userRoles,
                    include: [
                        { 
                            model: db.roles,
                            include: [
                                {
                                    model: db.rolePermissions,
                                    include: [
                                        {
                                            model: db.screens,
                                            // raw: true,
                                        }
                                    ],
                                    // raw: true,
                                }
                            ],
                            // raw: true,
                        }
                    ],
                    // raw: true,
                }
            ],
            raw: false,
        });
        if (!user) return RESPONSE.error(res, 1004, 404);
        
        user = user.toJSON();
        console.log('User found:', user);
        // const permissions_detal = user.role_permissions.map(p => p.permission);
        // const screen_detail = user.role_permissions.map(s => s.screen);

        // 2. Validate account status
        if (!user.is_verify) return RESPONSE.error(res, 1004, 404);
        if (!user.is_active) return RESPONSE.error(res, 1031, 404);
        
        // 3. Validate password
        if (!compare_password(password, user.password)) {
            return RESPONSE.error(res, 1005);
        };

        // 4. Create login data and tokens
        const login_data = {
            ...user,
            roleName: user.userRoles[0].role.role_name,
            roleId: user.userRoles[0].role.id,
            permissions: user.userRoles[0].role.rolePermissions.map((p) => {
                let finalObj = {
                    ...p,
                    screenName: p.screen.screenName,
                    frontendUrl: p.screen.frontendUrl,
                    sortOrder: p.screen.sortOrder,
                    section: p.screen.section,
                    iconName: p.screen.iconName
                }
                delete finalObj.screen;
                return finalObj; 
            }),
        }
        delete login_data.password;
        delete login_data.userRoles;
        const accessToken = create_access_token(login_data);
        const refreshToken = create_refresh_token(login_data);

        // 5. Store refresh token in database
        await db.userSessions.create({
            userId: user.id,
            refreshToken: refreshToken,
            accessToken: accessToken,
            loginTime: new Date(),
            expireTime: Date.now() + Number(config.jwt.refresh_time), // Set expiration time for refresh token
        });

        // 6. Final Response
        return RESPONSE.success(
            res,
            1002,
            {
                accessToken: accessToken,
                refreshToken: refreshToken,
                user: login_data
            },
            201
        );
    } catch (error) {
        console.error('Login error:', error);
        return RESPONSE.error(res, 9999, 500, error);
    }
};

export { login };