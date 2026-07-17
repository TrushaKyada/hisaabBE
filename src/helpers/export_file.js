import fs from 'fs';
import path from 'path';
import xlsx from 'node-xlsx';
import XLSX from 'xlsx';
import config from '../config/config.js';
import { Parser } from 'json2csv';
import { db } from '../models/index.js';
import crypto from 'crypto';

// const convert_to_CSV = async (data_arr, options) => {
//     try {
//         const { folder_path, filename = null, file_header } = options;

//         // Setup header from object keys if file_header is not provided
//         const fields = file_header || Object.keys(data_arr[0]);
//         const opts = { fields };
//         // Initialize the JSON to CSV parser
//         const parser = new Parser(opts);
//         const csv = parser.parse(data_arr);
//         // Generate the filename
//         const file_name = filename ? `${filename.replace(/ /g, '_')}.csv` : `file_${Date.now()}.csv`;

//         fs.mkdirSync(`public/${folder_path}`, { recursive: true });
//         fs.writeFileSync(`public/${folder_path}/${file_name}`, csv);

//         // Return the file path for use by the front end or other systems
//         return `${config.app_project_path}/${folder_path}/${file_name}`;
//     } catch (error) {
//         throw new Error(error);
//     }
// };

// Sanitize a single value
const sanitizeValue = value => {
    return value === null || value === undefined || value === '' || (typeof value === 'number' && isNaN(value)) ? 0 : value;
};

// Sanitize the entire data array
const sanitizeData = dataArr => {
    return dataArr.map(row => {
        const sanitizedRow = {};
        for (const key in row) {
            sanitizedRow[key] = sanitizeValue(row[key]);
        }
        return sanitizedRow;
    });
};

const convert_to_CSV = async (data_arr, options, remove_senitize = false) => {
    try {
        const { folder_path, filename = null, file_header, user_id } = options;

        // Sanitize the data first
        const sanitizedData = remove_senitize ? data_arr : sanitizeData(data_arr);

        // Setup header from object keys if file_header is not provided
        const fields = file_header || Object.keys(sanitizedData[0]);
        const opts = { fields };

        const parser = new Parser(opts);
        const csv = parser.parse(sanitizedData);

        const file_name = filename ? `${filename.replace(/ /g, '_')}.csv` : `file_${Date.now()}.csv`;

        fs.mkdirSync(`public/${folder_path}`, { recursive: true });
        fs.writeFileSync(`public/${folder_path}/${file_name}`, csv);

        const randomString = crypto.randomBytes(8).toString('hex');
        await db.securr_export_files.create({
            user_id: user_id,
            file: `/${folder_path}/${file_name}`,
            code: randomString,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        return randomString;
        // return `${config.app_project_path}/${folder_path}/${file_name}`;
        // return `${folder_path}/${file_name}`;
    } catch (error) {
        throw new Error(error);
    }
};

const convert_to_XLSX = async (data_arr, options) => {
    try {
        const { folder_path, filename = null, file_header, is_numeric_data = false, user_id } = options;

        const header = file_header || Object.keys(data_arr[0]);

        // Dynamically detect number fields by scanning values
        const values = is_numeric_data ? data_arr : convertToNumberCellValue(data_arr, header);

        const sheetData = [header, ...values];

        const buffer = xlsx.build([
            {
                name: path.basename(folder_path).replace(/[:\\\/\?\*\[\]]/g, '_'),
                data: sheetData
            }
        ]);
        console.log('build-data');
        const file_name = filename ? `${filename.replace(/ /g, '_')}.xlsx` : `file_${Date.now()}.xlsx`;

        // Ensure the directory exists
        fs.mkdirSync(`public/${folder_path}`, { recursive: true });

        // Write the file
        fs.writeFileSync(`public/${folder_path}/${file_name}`, buffer);

        const randomString = crypto.randomBytes(8).toString('hex');
        await db.securr_export_files.create({
            user_id: user_id,
            file: `/${folder_path}/${file_name}`,
            code: randomString,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        return randomString;
    } catch (error) {
        throw new Error(error);
    }
};

// const convert_to_XLSX = async (data_arr, options) => {
//     try {
//         const { folder_path, filename = null, file_header } = options;
//         const data = data_arr.map(item => {
//             const keys = Object.keys(item);
//             const values = Object.values(item);
//             const obj = {};
//             for (let i = 0; i < keys.length; i++) {
//                 obj[keys[i]] = values[i];
//             }
//             return obj;
//         });

//         // Setup header from object keys
//         const header = file_header || Object.keys(data[0]);
//         // Setup values from object values
//         const values = data.map(item => Object.values(item));
//         // Concat header and values with a line break
//         const csv = [header, ...values];
//         // //write in excel file
//         const buffer = xlsx.build([{ name: folder_path, data: csv }]);
//         const file_name = filename ? `${filename.replace(/ /g, '_')}.xlsx` : `file_${Date.now()}.xlsx`;
//         fs.mkdirSync(`public/${folder_path}`, { recursive: true });
//         fs.writeFileSync(`public/${folder_path}/${file_name}`, buffer);
//         return `${config.app_project_path}/${folder_path}/${file_name}`;
//     } catch (error) {
//         throw new Error(error);
//     }
// };
const get_export_file_URL = async (data_arr, options, remove_senitize) => {
    try {
        const { folder_path, filename = null, file_type = 'csv', file_header = null, is_numeric_data, user_id } = options;
        if (file_type.toLowerCase() === 'xlsx') {
            return await convert_to_XLSX(data_arr, { folder_path, filename, file_header, user_id, is_numeric_data });
        }
        if (file_type.toLowerCase() === 'csv') {
            return await convert_to_CSV(data_arr, { folder_path, filename, file_header, user_id, is_numeric_data }, remove_senitize);
        }
        return null;
    } catch (error) {
        console.log(`Error in get_export_file_URL: ${error.message}`);

        throw new Error(error);
    }
};
export { get_export_file_URL };

function convertToNumberCellValue(data_arr, header) {
    const values = [];

    for (const row of data_arr) {
        const processedRow = [];

        for (const key of header) {
            const value = row[key];

            const isNumeric = typeof value === 'number' || (!isNaN(value) && value !== '' && value !== null);

            if (isNumeric) {
                processedRow.push({
                    v: typeof value === 'number' ? value : parseFloat(value) || 0,
                    t: 'n',
                    z: '#,##0.00'
                });
            } else {
                processedRow.push({
                    v: value || '',
                    t: 's'
                });
            }
        }

        values.push(processedRow);
    }
    return values;
}
