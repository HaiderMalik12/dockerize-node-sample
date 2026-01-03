const express = require('express');
const app = express();
const PORT = 3000;


app.get('/',(req,res) => {
    return res.json({
        msg: 'Welcome to node app'
    })
});

app.listen(PORT, () => {
    console.log('Server has started...')
});

