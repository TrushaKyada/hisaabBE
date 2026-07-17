import config from '../config/config.js';
import fs from 'fs';

const image_upload = (file_obj_array, path_folder, field_name) => {
    let filePath = null;
    for (let index = 0, len = file_obj_array.length; index < len; ++index) {
        if (file_obj_array[index].field_name === field_name) {
            let img_extension = file_obj_array[index].originalname.split('.');
            img_extension = img_extension[img_extension.length - 1];
            const uploaded_file = index + Date.now() + '.' + img_extension;
            filePath = `${path_folder}/${uploaded_file}`;
            const upload_path = `./public/images/${path_folder}/${uploaded_file}`;
            if (!fs.existsSync(`./public/images/${path_folder}`)) {
                fs.mkdirSync(`./public/images/${path_folder}`, {
                    recursive: true
                });
            }
            const out_stream = fs.createWriteStream(upload_path);
            out_stream.write(file_obj_array[0].buffer);
            out_stream.end();
        }
    }
    return filePath;
};

const delete_file = async file_path => {
    try {
        const newFile_path = file_path.replace(`${config.app_project_path}`, 'public');
        fs.unlinkSync(newFile_path);
        return true;
    } catch (error) {
        return false;
    }
};

export { image_upload, delete_file };
