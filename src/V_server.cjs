const express = require('express');
const { exec } = require('child_process');
const multer = require('multer');
const path = require('path');
const app = express();
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => cb(null, file.originalname)
});
const upload = multer({ storage: storage });
app.use(express.urlencoded({ extended: true }));
// File Upload
app.post('/upload-report', upload.single('report'), (req, res) => {
    res.send("File uploaded successfully to /uploads/" + req.file.originalname);
});
//  OS Command Injection 
app.get('/check-system', (req, res) => {
    let command = req.query.cmd;
    exec(command, (error, stdout, stderr) => {
        res.send(`<pre>${stdout}</pre>`);
    });
});
//  XSS
app.get('/search', (req, res) => {
    let query = req.query.q;
    res.send("<h1>Search results for: " + query + "</h1>");
});

app.use('/uploads', express.static('uploads'));
app.listen(5000, () => console.log('Vulnerable Backend running on port 5000'));