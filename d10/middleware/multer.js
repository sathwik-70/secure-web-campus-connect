// multer to handle file uploads to the disk storage

import multer from "multer";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2* 1024 * 1024
    }
})
export default upload;
