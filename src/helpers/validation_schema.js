const pass_validation = 'required|password_pattern';
const sort_order = 'in:ASC,DESC';
const file_type = 'in:csv,xlsx';
const validation_schema = {
    '/auth/login': {
        schema: {
            email: 'required|email'
        }
    },
    '/auth/refresh-token': {
        schema: {
            refreshToken: 'required'
        }
    },
    // '/auth/get-header-data': {
    //     schema: {
    //         token: 'required'
    //     }
    // },
    '/auth/forgot-password': {
        schema: {
            email: 'required|email'
        }
    },
    '/auth/reset-password': {
        schema: {
            token: 'required',
            password: pass_validation,
            confirm_password: pass_validation
        }
    },
    '/user/change-password': {
        schema: {
            password: pass_validation,
            confirm_password: pass_validation,
            old_password: pass_validation
        }
    },
    '/user/send-invitation': {
        schema: {
            first_name: 'required',
            last_name: 'required',
            email: 'required|email',
            permission_id: 'required',
            screen_ids: 'array',
            permissions_data: 'array'
        }
    },
    '/vertical-master/import': {
        schema: {
            files: 'required'
        }
    },
    'vertical_master/export': {
        schema: {
            sort_order,
            file_type
        }
    },
    '/vertical-master/export_template': {
        schema: {
            file_type
        }
    },
    '/vertical-master/get': {
        schema: {
            sort_order
        }
    },
    '/product-master/import': {
        schema: {
            files: 'required'
        }
    },
    '/product-master/export': {
        schema: {
            sort_order,
            file_type
        }
    },
    '/product-master/export-template': {
        schema: {
            file_type
        }
    },
    '/product-master/get': {
        schema: {
            sort_order
        }
    },
    '/branch-master/import': {
        schema: {
            files: 'required'
        }
    },
    '/branch-master/export': {
        schema: {
            sort_order,
            file_type
        }
    },
    '/branch-master/export-template': {
        schema: {
            file_type
        }
    },
    '/branch-master/get': {
        schema: {
            sort_order
        }
    },
    '/branch-master/location-dropdown': {
        schema: {
            ilZone: 'required|string',
            state: 'required|string'
        }
    },
    '/branch-master/branch-dropdown': {
        schema: {
            ilZone: 'required|string',
            state: 'required|string',
            location: 'required|string'
        }
    },
    '/oem/version/add': {
        schema: {
            version: 'required|string',
            start_month: 'required|string',
            end_month: 'required|string',
            data_copy_month: 'required|string'
        }
    },
    '/oem/version/lock': {
        schema: {
            id: 'required|string'
        }
    },
    '/oem/add-filter': {
        schema: {
            verticals: 'required'
        }
    },
    '/oem/get-motor-product': {
        schema: {
            business_type: 'required|array',
            product_segment: 'required|array'
        }
    },
    '/oem/get-target-product': {
        schema: {
            product_segment: 'required',
            business_type: 'required',
            VERTICAL_REPORTING_REV: 'required'
        }
    },
    '/oem/get-company-list': {
        schema: {
            version_id: 'required|string'
        }
    },
    '/oem/mapping': {
        schema: {
            name: 'required|string',
            vertical: 'required'
        }
    },
    'oem/get-broker-list': {
        schema: {
            version_id: 'required|string'
        }
    },
    '/non-motor-actual/import': {
        schema: {
            files: 'required'
        }
    },
    '/non-motor-actual/BBG/get': {
        schema: {
            VERTICAL_REPORTING_REV: 'required',
            VERTICAL_CATEGORY: 'required',
            business_type: 'required',
            version_id: 'required'
        }
    },
    '/slr/product-segment-wise-segment': {
        schema: {
            'product-segment': 'required'
        }
    },
    '/slr/vertical-verticalRev-dropdown': {
        schema: {
            motor_type: 'required'
        }
    },
    '/non-motor-actual/affinity-sales/get': {
        schema: {
            VERTICAL_REPORTING_REV: 'required',
            VERTICAL_CATEGORY: 'required',
            business_type: 'required',
            version_id: 'required'
        }
    },
    '/non-motor-actual/get-product-segment': {
        schema: {
            VERTICAL_REPORTING_REV: 'required',
            VERTICAL_CATEGORY: 'required'
        }
    },
    '/non-motor-actual/krg/get-relationship': {
        schema: {
            CATEGORY: 'required'
        }
    },
    '/filter/import': {
        schema: {
            version_id: 'required'
        }
    },
    '/non-motor-actual/import-vertical-mapping': {
        schema: {
            version_id: 'required|integer',
            files: 'required'
        }
    },
    '/slr/import-slr-template': {
        schema: {
            version_id: 'required|integer',
            matrix: 'required',
            files: 'required'
        }
    },
    '/slr/import-slr-factor': {
        schema: {
            version_id: 'required|integer',
            files: 'required'
        }
    },
    '/oem/version/edit': {
        schema: {
            version: 'required|integer',
            start_month: 'required',
            end_month: 'required',
            data_copy_month: 'required'
        }
    },
    '/slr/import-slr-override': {
        schema: {
            version_id: 'required|integer',
            files: 'required'
        }
    }
};

export { validation_schema };
