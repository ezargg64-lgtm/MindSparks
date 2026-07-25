const express = require('express');
const multer = require('multer');
const { handleUpload } = require('../controllers/uploadController');
const { validateUploadConfig } = require('../middleware/validateUpload');
const { uploadLimiter } = require('../middleware/rateLimiters');

const router = express.Router();

// Memory storage for 100% in-RAM processing (Zero disk footprint)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
    ];
    const ext = file.originalname.toLowerCase().split('.').pop();
    if (allowedTypes.includes(file.mimetype) || ['pdf', 'docx', 'txt'].includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOCX, and TXT files are allowed.'));
    }
  },
});

router.post('/', uploadLimiter, upload.single('file'), validateUploadConfig, handleUpload);

module.exports = router;
