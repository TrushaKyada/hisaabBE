const MESSAGES = {
    // Authentication
    1001: 'User registered successfully',
    1002: 'Login successfully',
    1003: 'Email address already registered',
    1004: 'This user is not registered. Please check your email',
    1005: 'Your password is incorrect.Please enter correct password',
    1006: 'Confirm password does not match with password',
    1007: 'Check your email for password reset instructions',
    1008: 'Password updated successfully',
    1009: 'You are unauthorized',
    1010: 'Logout successfully',
    1011: 'Email is not verified',
    1012: 'Invitation sent successfully',
    1013: 'Please change your password',
    1014: 'Permission data not found',
    1015: 'Screen data not found',
    1016: 'Reset password instructions send to user email',
    1017: 'Your link expired, Please try again',
    1018: 'Your previous password and new password must be different.',
    1019: 'Old password does not match',
    1020: 'You are not authorized to perform this action',
    1021: 'Your link expired, Please contact your administrator',
    1022: 'Phone number already registered',
    1023: 'User deleted successfully',
    1024: 'User data not found',
    1025: 'User profile updated successfully',
    1026: 'Get user details successfully',
    1027: 'Get permission dropdown successfully',
    1029: 'User activated successfully.',
    1030: 'User deactivated successfully.',
    1028: 'Get user list',
    1031: 'Your account has been deactivated please contact your administrator',
    1032: 'Data not found',
    1033: 'You are already logged in anywhere else. Please log out there before logging in here.',
    1034: 'Your token has been expired, please login again.',
    1035: 'Admin already exists.',
    1036: 'Token refreshed successfully',

    2001: 'Export Branch master template file successfully',
    2002: 'Branch master data export successfully',
    2003: 'Import Branch master successfully',
    2004: 'Get Branch master successfully',
    2005: 'Get IL Zone dropdown successfully',
    2006: 'Get State dropdown successfully',
    2007: 'Get Location dropdown successfully',
    2008: 'Get Branch dropdown successfully',
    2009: 'Location data not found',
    2010: 'Permission data not found',
    2011: 'ILZone data not found',
    2012: 'Branch data not found',
    2013: 'State data not found',
    2014: 'Get Branch master error',
    2015: 'User branch data is invalid',
    2016: 'Get travel category successfully',
    2017: 'We have received your request. The file will be sent to your email shortly.',
    2018: 'Get import process flag successfully',
    2019: 'File uploaded successfully. Processing started in background, You will be notified once processing is complete',

    // Product master
    3001: 'Export Product master template file successfully',
    3002: 'Product master data export successfully',
    3003: 'Import Product master successfully',
    3004: 'Get Product master error',
    3005: 'Get Product master successfully',
    3006: 'Export Product master successfully',

    // Vertical master
    4001: 'Export Vertical master template file successfully',
    4002: 'Vertical master data export successfully',
    4003: 'Import Vertical master successfully',
    4004: 'Get Vertical master error',
    4005: 'Get Vertical master successfully',
    4006: 'Export Vertical master successfully',
    4007: 'Get Vertical reporting rev successfully',
    4008: 'Get Vertical category successfully',

    // motor-actual
    5001: 'Get motor actual successfully',
    5002: 'You can not update any details because this version is locked',

    // OEM
    6001: 'Get business successfully',
    6002: 'Add business successfully',
    6003: 'All fields are required for each data entry',
    6004: 'Data should be a non-empty array',
    6005: 'Add segments successfully',
    6006: 'Get OEM successfully',
    6007: 'Product segment is required',
    6008: 'Get OEM filter successfully',
    6009: 'Add OEM filter successfully',
    6010: 'Get company list successfully',
    6011: 'You can not update any details because this version is locked',
    6012: 'Version is created successfully',
    6013: 'Get version successfully',
    6014: 'Version is locked successfully',
    6015: 'Version not found',
    6016: 'Version is already exists',
    6017: 'Get broker list successfully',
    6018: 'Broker is required',
    6019: 'Mapping is created successfully',
    6020: 'Mapping is already exists',
    6021: 'Mapping data not found',
    6022: 'Mapping is updated successfully',
    6023: 'Mapping is deleted successfully',
    6024: 'Get mapping successfully',
    6025: 'Vertical mapping does not match with this particular category',
    6026: 'Broker mapping does not match',
    6027: 'Version is updated successfully',
    6028: 'Mapping updated successfully',
    6029: 'Get motor product successfully',
    6030: 'Mapping data is not valid',

    // krg
    6501: 'Get KRG category successfully',
    6502: 'Get KRG relationship successfully',

    // retention-actual
    7001: 'import retention actual successfully',

    // non-motor-actual
    8001: 'import non motor actual successfully',
    8002: 'Export non motor actual template file successfully',
    8003: 'Get vertical segment successfully',
    8004: 'Get affinity sales successfully',
    8005: 'Get product segment successfully',
    8006: 'Get sme agency successfully',
    8007: 'Get health agency successfully',
    8008: 'Get KRG successfully',

    8009: 'Get Digital successfully',
    8010: 'Get Digital flat list successfully',

    8051: 'Get Retail Telesales successfully',

    // Common
    9000: 'Please enter valid data!',
    9001: 'File uploaded successfully!',
    9002: 'No data provided!',
    9003: 'Field updated successfully!',
    9004: 'Status updated successfully',
    9005: 'Either ids or field_name should be provided,not both',
    9006: 'Either ids or field_name should be required',
    9007: 'Data not Found',
    9008: 'Please select a file.',
    9009: 'Filter data imported successfully.',
    9010: 'Filter data exported successfully.',
    9011: 'You are not able to download this file. you can download only one time.',
    9012: 'success',
    9013: 'Maximum 500000 records allowed',
    9014: 'File too large to process',
    9015: 'Invalid CSRF token!',
    9016: 'Please provide CSRF token',

    9999: 'Something went wrong!'
};

const get_message = message_code => {
    if (isNaN(message_code)) {
        return message_code;
    }
    return message_code ? MESSAGES[message_code] : message_code;
};

export { get_message };
