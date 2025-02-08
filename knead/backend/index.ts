import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import fs from 'fs';
import path from 'path';


const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());


app.get('/', (req: Request, res: Response) => {
  res.send('Hello, World!');
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});