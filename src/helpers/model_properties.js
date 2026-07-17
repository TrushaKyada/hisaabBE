import { Sequelize } from 'sequelize';

export const id = {
    type: Sequelize.BIGINT,
    allowNull: true,
    autoIncrement: true,
    primaryKey: true
};

export const modelReference = (model, allowNull = false) => ({
    type: Sequelize.BIGINT,
    allowNull: allowNull,
    references: {
        model: model,
        key: 'id'
    }
});

export const modelKeyReference = (model, key, allowNull = false) => ({
    type: Sequelize.STRING,
    allowNull: allowNull,
    references: {
        model: model,
        key: key
    }
});
export const timeStamp = () => ({
    createdAt: {
        field: 'created_at',
        type: Sequelize.DATE,
        allowNull: true
    },
    updatedAt: {
        field: 'updated_at',
        type: Sequelize.DATE,
        allowNull: true
    },
    deletedAt: {
        field: 'deleted_at',
        type: Sequelize.DATE,
        allowNull: true
    }
});
const commonProperties = {
    boolean: { type: Sequelize.BOOLEAN },
    integer: { type: Sequelize.INTEGER },
    string: { type: Sequelize.STRING },
    bigInt: { type: Sequelize.BIGINT },
    text: { type: Sequelize.TEXT },
    date: { type: Sequelize.DATE },
    float: { type: Sequelize.FLOAT },
    array: { type: Sequelize.ARRAY(Sequelize.STRING) },
    array_text: { type: Sequelize.ARRAY(Sequelize.TEXT) },
    geometry: { type: Sequelize.GEOMETRY('POINT') },
    jsonb: { type: Sequelize.JSONB },
    numeric: { type: Sequelize.NUMERIC }
};

export const dataType = (type, allowNull = true, defaultValue = null, length = null) => {
    if (type === 'boolean' && defaultValue === null) defaultValue = false;
    return {
        ...commonProperties[type],
        allowNull: allowNull,
        ...(length !== null && type === 'string' && { type: Sequelize.STRING(length) }),
        ...{ defaultValue }
    };
};
export const common_defaultScope = {
    defaultScope: {
        attributes: {
            exclude: ['createdAt', 'updatedAt']
        }
    }
};
