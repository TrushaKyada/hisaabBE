import jwt from 'jsonwebtoken';
import config from '../config/config.js';

const { secret_key, access_time, refresh_time, verification_time, verification_time_for_registration, verification_time_for_change_password } =
    config.jwt;

const create_access_token = data => {
    const token = jwt.sign(data, secret_key, { expiresIn: access_time });
    return token;
};
const create_refresh_token = data => {
    const token = jwt.sign(data, secret_key, { expiresIn: refresh_time });
    return token;
};

const create_verification_token = data => {
    const token = jwt.sign(data, secret_key, {
        expiresIn: verification_time
    });
    return token;
};

const verify_token = token => {
    let value;
    try {
        value = jwt.verify(token, secret_key);
    } catch (error) {
        value = null;
    }
    return value;
};

const get_order = (sortOrder, keyword) => {
    return sortOrder == 1 ? [[keyword, 'ASC']] : [[keyword, 'DESC']];
};

export {
    create_access_token,
    create_refresh_token,   
    create_verification_token,
    verify_token,
    get_order
};
