import { dataType, timeStamp } from '../../helpers/model_properties.js';

// user model
export default (sequelize, Sequelize, schema) => {
    const users = sequelize.define(
        'users',
        {
            first_name: {
                ...dataType('string', false),
                set(value) {
                    this.setDataValue('first_name', value.charAt(0).toUpperCase() + value.slice(1));
                }
            },
            last_name: {
                ...dataType('string'),
                set(value) {
                    this.setDataValue('last_name', value.charAt(0)?.toUpperCase() + value.slice(1));
                }
            },
            // is_admin: {
            //     ...dataType('boolean')
            // },
            email: {
                ...dataType('string', false),
                set(value) {
                    this.setDataValue('email', value.toLowerCase());
                },
                get() {
                    const val = this.getDataValue('email');
                    return val ? val.toLowerCase() : null;
                }
            },
            is_verify: {
                ...dataType('boolean'),
                defaultValue: true
            },
            is_active: {
                ...dataType('boolean'),
                defaultValue: true
            },
            // is_supper_admin: {
            //     ...dataType('boolean'),
            //     defaultValue: false
            // },
            // change_password_token: dataType('text'),
            invite_token: dataType('text'),
            verify_token: dataType('text'),
            reset_password_token: dataType('text'),
            reset_password_expires: dataType('bigInt'),
            password: dataType('text'),
            ...timeStamp()
        },
        {
            schema,
            tableName: 'users',
            paranoid: true,
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'verify_token', 'reset_password_token'] }
            }
        }
    );
    return users;
};
