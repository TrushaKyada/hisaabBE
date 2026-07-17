import { dataType, timeStamp, modelReference } from '../../helpers/model_properties.js';

// user session model
export default (sequelize, Sequelize, schema) => {
    const userSessions = sequelize.define(
        'userSessions',
        {
            userId: modelReference('users'),
            accessToken: dataType('text', false),
            refreshToken: dataType('text', false),
            loginTime: {
                type: Sequelize.DATE,
                defaultValue: new Date()
            },
            expireTime: dataType('bigInt', false),
            logoutTime: dataType('date'),
            ...timeStamp()
        },
        {
            paranoid: true,
            schema,
            tableName: 'userSessions',
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            }
        }
    );
    return userSessions;
};
