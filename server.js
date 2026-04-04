const express = require('express');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 10000;
app.get('/', (req, res) => {
  fs.readFile('results.txt', 'utf8', (err, data) => {
    if (err) return res.send('جاري رفع البيانات...');
    res.send('<pre style="background:#000;color:#0f0;padding:20px">' + data + '</pre>');
  });
});
app.listen(port, () => console.log('Server Live'));
