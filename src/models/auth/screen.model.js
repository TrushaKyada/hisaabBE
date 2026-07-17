import { dataType, timeStamp } from '../../helpers/model_properties.js';

// user session model
export default (sequelize, Sequelize, schema) => {
    const screens = sequelize.define(
        'screens',
        {
            screenName: dataType('string', false),
            frontendUrl: dataType('string', false),
            sortOrder: dataType('bigInt', false),
            section: dataType('string', false),
            iconName: dataType('string'),
            ...timeStamp()
        },
        {
            paranoid: true,
            schema,
            tableName: 'screens',
            defaultScope: {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            }
        }
    );
    return screens;
};
