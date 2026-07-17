import Validator from 'validatorjs';
import { validation_schema } from './validation_schema.js';
import { RESPONSE } from './response.js';

(() => {
    Validator.register(
        'password_pattern',
        value => {
            return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(value);
        },
        'Password must contain 8 or more characters with at least one of each: uppercase, lowercase, number, and special characters!'
    );
})();

const check_validation = async (req, res, next) => {
    const original_url = req.originalUrl;
    const url = original_url.split('/api/v1')?.[1];
    const path = url?.split('?')?.[0];
    const validate_schema_data = validation_schema[path];
    if (validate_schema_data) {
        const { body, query, files } = req;
        const body_data = { ...body, ...query, files };
        const { schema, message } = validate_schema_data;
        const validation = new Validator(body_data, schema, message);
        if (validation.fails()) {
            const first_attribute = Object.keys(validation.errors.all())[0];
            const error_message = validation.errors.first(first_attribute);
            const data = { is_redirect: false };

            return RESPONSE.error(res, error_message, 422, null, data);
        } else {
            return next();
        }
    }
    return next();
};

export { check_validation };
