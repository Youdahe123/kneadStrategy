import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/data', (req, res) => {
    const jsonData = req.body; 
    console.log("Received JSON Data:", jsonData);

    
    res.status(200).json({ message: "Data received successfully" });
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
