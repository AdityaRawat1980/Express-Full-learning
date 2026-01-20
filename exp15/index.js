// import express from 'express';
// import multer from 'multer';

// const app = express();
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, 'uploads/');
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + '-' + file.originalname);
//     }
// })

// const uplod = multer({storage: storage});

// app.get('/', (req, res) => {
//   res.send(`
//     <form action="/uplode" method="post" enctype="multipart/form-data">
//       <input type="file" name="fileUpload" />
//       <button type="submit">Submit</button>
//     </form>
//     `);
// });

// app.post('/uplode', uplod.single('fileUpload'), (req, res) => {
//   res.send({
//     message: 'File uploaded successfully',
//     info: req.file
//   });
// });

// app.listen(3000);


