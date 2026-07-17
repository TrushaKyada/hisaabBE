import { dataType, timeStamp, modelReference } from '../../helpers/model_properties.js';

// user session model
export default (sequelize, Sequelize, schema) => {
    const roles = sequelize.define(
        'roles',
        {
            roleName: dataType('string', false),
            ...timeStamp()
        },
        {
            paranoid: true,
            schema,
            tableName: 'roles',
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            }
        }
    );
    return roles;
};
