const express = require('express');
const path = require('path');
const mysql = require('mysql2');
const multer = require('multer');
const app = express();

// Serve static files 
app.use(express.static(path.join(__dirname)));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage: storage });

// MySQL connection
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'chomthip_sport',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Route: Serve home page 
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route: Serve product detail HTML page
app.get('/shoedetail/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'shoedetail.html'));
});

// API: Get product data by ID 
app.get('/api/product/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);
  if (isNaN(productId)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  db.query('SELECT * FROM products WHERE id = ?', [productId], (err, results) => {
    if (err) {
      console.error('Error fetching product:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length > 0) {
      res.json(results[0]);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });
});

// Route: Add product page
app.get('/add_product', (req, res) => {
  res.sendFile(path.join(__dirname, 'add_product.html'));
});

// Route: Handle product submission
app.post('/add_product', upload.single('image'), (req, res) => {
  const { name, description, price } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  db.query(
    'INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)',
    [name, description, price, image],
    (err, results) => {
      if (err) {
        console.error('Error adding product:', err);
        return res.status(500).send('Error adding product');
      }

      const productId = results.insertId;
      res.redirect(`/shoedetail/${productId}`);
    }
  );
});

// Route: List all products
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      return res.status(500).send('Error fetching products');
    }

    res.json(results); // You can change this to render HTML if needed
  });
});

// Start server
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
