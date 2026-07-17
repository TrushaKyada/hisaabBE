import fs from 'fs';
import xlsx from 'xlsx';
import csv from 'csv-parser';

const import_file = async (files, read_file = false, sheet_index = 0) => {
    const response = {};
    try {
        let results = [];
        fs.mkdirSync(`public/temp`, { recursive: true });
        let filename = read_file ? files : `${files[0].originalname.split('.')[0]}_${Date.now()}.${files[0].originalname.split('.')[1]}`;
        filename = filename.replace(/ /g, '_');
        const out_stream = fs.createWriteStream(`public/temp/${filename}`);
        if (!read_file) {
            const finish_promise = new Promise((resolve, reject) => {
                out_stream.on('finish', () => {
                    resolve();
                });

                out_stream.on('error', err => {
                    reject(new Error(err));
                });
            });
            out_stream.write(files[0].buffer);
            out_stream.end();
            await finish_promise;
        }
        if (filename.split('.').pop() == 'csv') {
            const parseCSV = filename => {
                return new Promise((resolve, reject) => {
                    const results = [];
                    if (filename.split('.').pop() === 'csv') {
                        fs.createReadStream(`public/temp/${filename}`)
                            .pipe(csv())
                            .on('data', data => results.push(data)) // Push each row into results array
                            .on('end', () => {
                                resolve(results); // Resolve the promise with the results array
                            });
                    } else {
                        reject(new Error('File is not a CSV'));
                    }
                });
            };

            // Using the arrow function to process the CSV
            const processCSV = async filename => {
                try {
                    return await parseCSV(filename); // Wait for the results
                } catch (error) {
                    throw new Error(error);
                }
            };

            // Call the arrow function
            response.data = await processCSV(filename);
        }

        if (filename.split('.').pop() == 'xlsx') {
            const workbook = xlsx.readFile(`public/temp/${filename}`);

            const sheetName = workbook.SheetNames[sheet_index];
            const worksheet = workbook.Sheets[sheetName];

            results = xlsx.utils.sheet_to_json(worksheet, { defval: '' });

            response.data = results;
        }

        response.status = true;
        response.filename = filename;
    } catch (error) {
        response.status = false;
        response.error = error;
    }
    return response;
};

const month_key_formate = key => {
    try {
        const match = key.match(/^([A-Za-z]{3})-(\d{2})$|^(\d{2})-([A-Za-z]{3})$/);
        let formattedKey;
        if (match) {
            if (match[1] && match[2]) {
                // Format is already Apr-23
                formattedKey = `${match[1]}-${match[2]}`;
            } else if (match[3] && match[4]) {
                // Format is 23-Apr → convert to Apr-23
                formattedKey = `${match[4]}-${match[3]}`;
            }
        }
        return formattedKey;
    } catch (error) {
        throw new Error(error);
    }
};

export { import_file, month_key_formate };
