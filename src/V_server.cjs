const express = require('express');
const { execFile } = require('child_process');
const multer = require('multer');
const path = require('path');
const escape = require('escape-html');

const app = express();

// =======================
// Secure File Upload
// =======================
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "_" + path.basename(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();

        if (file.mimetype !== 'application/pdf' || ext !== '.pdf') {
            return cb(new Error('Only PDF allowed'), false);
        }

        cb(null, true);
    }
});

app.use(express.urlencoded({ extended: true }));

app.post('/upload-report', (req, res) => {
    upload.single('report')(req, res, function (err) {
        if (err) {
            return res.send("Upload failed: Only PDF allowed");
        }

        if (!req.file) {
            return res.send("Upload failed: No file uploaded");
        }

        res.send("File uploaded successfully");
    });
});

// =======================
// FIXED Command Injection
// =======================
app.get('/check-system', (req, res) => {
    const ip = req.query.ip;

    if (!ip || !/^[0-9.]+$/.test(ip)) {
        return res.send("Invalid IP");
    }

    execFile('ping', ['-c', '1', ip], (error, stdout, stderr) => {
        res.send(`<pre>${escape(stdout)}</pre>`);
    });
});

// =======================
// FIXED XSS
// =======================
app.get('/search', (req, res) => {
    const safeQuery = escape(req.query.q || "");
    res.send("<h1>Search results for: " + safeQuery + "</h1>");
});

// Static uploads disabled for security

app.listen(5000, '0.0.0.0', () => {
    console.log('Secure Backend running on port 5000');
});