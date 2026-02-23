const multer = require('multer');
const path = require('path');

// Configure how and where Multer saves uploaded files
const storage = multer.diskStorage({
    destination(req, file, cb) {
        // Save files inside the local 'uploads' directory
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        // File name = fieldname + current timestamp + original extension
        // e.g., image-163456789.jpg to prevent name collisions
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

// Check File Type to ensure only images are uploaded
function checkFileType(file, cb) {
    // Allowed extensions
    const filetypes = /jpg|jpeg|png/;
    // Check extension
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // Check mime type
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Images Only! (jpg, jpeg, png)'));
    }
}

// Init Multer
const upload = multer({
    storage,
    // File size limit (e.g., 5MB)
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

module.exports = upload;
