const get_html_add_employee = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <p>Hello ${data.first_name},</p>
       
           <p>This is regarding Planify - Bottom Up application. We have been requested to provide access to you for Planify - Bottom Up application for budget planning.</p>
           <p>Please use the link <a href=${data.sign_up_url}>Click here</a> to complete the sign-up process and gain access to your account.</p>
           
           <p>Also, be advised that above link is unique to the email address that is copied and should not be forwarded. Also, the time to complete this request is 48 hours.</p>
        
        <p>warm regards,</p>
        <p>${data.name}</p>

    </body>
    </html>`;
};

const get_html_reset_password = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <p>Hello Dear ${data.first_name},</p>
        <p>There's been a request to reset your password. if this was you requesting the password, please use the below link to reset </p>
        <a href=${data.reset_password_url}>Click here</a>

        <p>Thank you,</p> 
        <p>${data.admin_name}</p>  
    </body>
    </html>`;
};

const get_html_email_user = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
      <p>Hello ${data.first_name},</p>
        <p>You have successfully onboarded on to ${data.admin_name}. You will be assigned the appropriate access to perform the roles.</p>

        <p>Thank you,</p>
        <p>${data.admin_name}</p>   
    
    </body>
    </html>`;
};

const get_html_active_user = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <p>Hello Dear ${data.first_name},</p>
        <p>Your account has been activated. Please contact your company administrator for further clarifications.</p>

        <p>Thank you,</p>    
        <p>${data.admin_name}</p>
    </body>
    </html>`;
};

const get_html_inactive_user = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <p>Hello Dear ${data.first_name},</p>
        <p>Your account has been deactivated by CMS Admin.</p>
  
        <p>Thank you,</p>  
        <p>${data.admin_name}</p>  

    </body>
    </html>`;
};

const get_html_import_slr_override = data => {
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <p>Hello Dear ${data.user_name},</p>
        <p>Your SLR Override's total success data: ${data.total_success} is imported successfully</p>
  
        <p>Thank you,</p>  
        <p>${data.admin_name}</p>  

    </body>
    </html>`;
};
export {
    get_html_add_employee,
    get_html_reset_password,
    get_html_email_user,
    get_html_active_user,
    get_html_inactive_user,
    get_html_import_slr_override
};
