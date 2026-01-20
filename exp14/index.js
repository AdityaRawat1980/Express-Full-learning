import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.get('/', (req, res) => {
  res.send({
    name: 'Express API',
    version: '1.0.0',
    description: 'A simple Express API example'
  });
});

app.listen(3000, () => {
  console.log(`Server is running at http://localhost:3000`);
});
