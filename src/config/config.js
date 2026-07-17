import 'dotenv/config';
const client_url = process.env.CLIENT_URL;
const app_project_path = process.env.APP_PROJECT_PATH;
const app_socket_url = process.env.APP_SOCKET_URL;
const _config = {
    development: {
        database: process.env.DB_NAME,
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        port: process.env.DB_PORT,
        pool: {
            max: process.env.POOL_MAX,
            min: process.env.POOL_MIN,
            acquire: process.env.POOL_ACQUIRE,
            idle: process.env.POOL_IDLE
        },
        custom_schema: process.env.CUSTOM_SCHEMA
    },
    certificate: {
        privkey: process.env.PRIVKEY_PATH,
        fullchain: process.env.FULLCHAIN_PATH
    },
    crypto: {
        secret_key: process.env.CRYPTO_SECRET_KEY,
        jwt_crypto_security_key: process.env.JWT_CRYPTO_SECRET_KEY,
        crypto_flag: process.env.CRYPTO_FLAG
    },
    jwt: {
        secret_key: process.env.JWT_SECRET_KEY,
        access_time: process.env.JWT_ACCESS_TIME,
        refresh_time: process.env.JWT_REFRESH_TIME,
        verification_time: process.env.JWT_VERIFICATION_TIME,
        verification_time_for_registration: process.env.JWT_VERIFICATION_TIME_FOR_REGITERATION,
        verification_time_for_change_password: process.env.TIME_FOR_CHANGE_PASSWORD,
        publicKey: process.env.PUBLIC_KEY,
        privateKey: process.env.PRIVATE_KEY
    },
    time_for_change_password: process.env.TIME_FOR_CHANGE_PASSWORD,
    mail_services: {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        email: process.env.EMAIL_USERNAME,
        user_name: process.env.USER_NAME,
        password: process.env.EMAIL_PASSWORD
    },
    redis: {
        uri: process.env.REDIS_URI
    },
    user_id: {
        algo: process.env.ALGO
        // admin_id: process.env.ADMIN_ID ? process.env.ADMIN_ID.split(',').map(id => Number(id?.trim())) : [211]
    },
    n_pnl: {
        n_pnl_only: process.env.N_PNL_ONLY
    },
    protocol: process.env.PROTOCOL,
    port: process.env.APP_PORT,
    node_env: process.env.NODE_ENV,
    node_mode: process.env.NODE_MODE,
    test_mode: process.env.TEST_MODE,
    client_url,
    app_project_path,
    app_socket_url,
    app_base_url: `${app_project_path}/api/v1`,
    add_profile_details_url: `${client_url}/set-password`,
    reset_password_url: `${client_url}/reset-password`
};

export default Object.freeze(_config);
