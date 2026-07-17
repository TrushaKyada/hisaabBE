import { dataType, timeStamp, modelReference } from '../../helpers/model_properties.js';

// user session model
export default (sequelize, Sequelize, schema) => {
    const rolePermissions = sequelize.define(
        'rolePermissions',
        {
            screenId: modelReference('screens'),
            roleId: modelReference('roles'),
            canAdd: dataType('boolean', false),
            canEdit: dataType('boolean', false),
            canDelete: dataType('boolean', false),
            canView: dataType('boolean', false),
            isDisableAdd: dataType('boolean', false),
            isDisableEdit: dataType('boolean', false),
            isDisableDelete: dataType('boolean', false),
            isDisableView: dataType('boolean', false),
            isDefault: dataType('boolean'),
            ...timeStamp()
        },
        {
            paranoid: true,
            schema,
            tableName: 'rolePermissions',
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            }
        }
    );
    return rolePermissions;
};
