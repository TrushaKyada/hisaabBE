import { dataType, timeStamp, modelReference } from '../../helpers/model_properties.js';

// user session model
export default (sequelize, Sequelize, schema) => {
    const userRoles = sequelize.define(
        'userRoles',
        {
            userId: modelReference('users'),
            roleId: modelReference('roles'),
            ...timeStamp()
        },
        {
            paranoid: true,
            schema,
            tableName: 'userRoles',
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            }
        }
    );
    return userRoles;
};
