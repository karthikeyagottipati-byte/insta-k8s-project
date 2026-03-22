const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Instagram Clone Backend Running 🚀');
});

app.get('/posts', (req, res) => {
    res.json([
        { id: 1, caption: "Hello World", likes: 10 },
        { id: 2, caption: "My First Post", likes: 20 }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
