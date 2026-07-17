import nodemailer from 'nodemailer';
import config from '../config/config.js';
import { get_html_reset_password } from './email_template.js';

const transporter = nodemailer.createTransport({
    host: config.mail_services.host,
    port: config.mail_services.port,
    secure: false,
    auth: {
        user: config.mail_services.email,
        pass: config.mail_services.password
    }
});

const send_password_reset_email = async (user, reset_token) => {
    const reset_url = `${config.reset_password_url}?token=${reset_token}`;
    const html = get_html_reset_password({
        first_name: user.first_name,
        reset_password_url: reset_url
    });

    const mailOptions = {
        from: config.mail_services.email,
        to: user.email,
        subject: 'Password Reset Request',
        html: html
    };

    await transporter.sendMail(mailOptions);
};

export { send_password_reset_email };
