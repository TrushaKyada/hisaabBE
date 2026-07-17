import Sequelize from 'sequelize';
import config from '../config/config.js';

const sequelizeInstances = new Map();

// get Sequelize Instance
const getSequelizeInstance = async organization => {
    const sequelize = new Sequelize(organization, config.development.username, config.development.password, {
        host: config.development.host,
        dialect: config.development.dialect,
        port: config.development.port,
        operatorsAliases: 0,
        pool: {
            max: Number(config.development.pool.max),
            min: Number(config.development.pool.min),
            acquire: Number(config.development.pool.acquire),
            idle: Number(config.development.pool.idle)
        },
        logging: false
    });
    return sequelize;
};

// master database connection
const sequelize = await getSequelizeInstance(config.development.database);

const db = {};
const DB = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Optional: define your schema name here
const CUSTOM_SCHEMA = config.development.custom_schema;
// Ensure the schema exists
// await sequelize.createSchema(CUSTOM_SCHEMA, { ifNotExists: true });

// model require
import userModel from './auth/user.model.js';
import roleModel from './auth/role.model.js';
import screenModel from './auth/screen.model.js';
import userSessionModel from './auth/userSession.model.js';
import userRoleModel from './auth/userRole.model.js';
import rolePermissionModel from './auth/rolePermission.model.js';

db.users = userModel(sequelize, Sequelize, CUSTOM_SCHEMA);
db.userSessions = userSessionModel(sequelize, Sequelize, CUSTOM_SCHEMA);
db.roles = roleModel(sequelize, Sequelize, CUSTOM_SCHEMA);
db.screens = screenModel(sequelize, Sequelize, CUSTOM_SCHEMA);
db.userRoles = userRoleModel(sequelize, Sequelize, CUSTOM_SCHEMA);
db.rolePermissions = rolePermissionModel(sequelize, Sequelize, CUSTOM_SCHEMA);

// relations
db.users.hasMany(db.userSessions, { foreignKey: 'userId' });
db.userSessions.belongsTo(db.users, { foreignKey: 'userId' });

db.users.hasMany(db.userRoles, { foreignKey: 'userId' });
db.userRoles.belongsTo(db.users, { foreignKey: 'userId' });

db.roles.hasMany(db.userRoles, { foreignKey: 'roleId' });
db.userRoles.belongsTo(db.roles, { foreignKey: 'roleId' });

db.roles.hasMany(db.rolePermissions, { foreignKey: 'roleId' });
db.rolePermissions.belongsTo(db.roles, { foreignKey: 'roleId' });

db.screens.hasMany(db.rolePermissions, { foreignKey: 'screenId' });
db.rolePermissions.belongsTo(db.screens, { foreignKey: 'screenId' });

await sequelize.sync({ alter: true });

console.log(`All models synchronized  successfully to database : ${config.development.database}`);
export { db, DB };
