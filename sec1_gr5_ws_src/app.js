const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const mysql = require('mysql2');
const session = require('express-session');


const app = express();
const PORT = process.env.PORT || 8081;
const router = express.Router();

// --- Define Root and Front-end Paths ---
const projectRoot = path.join(__dirname, '..');
const frontEndPath = path.join(projectRoot, 'sec1_gr5_fe_src');
const htmlPath = path.join(frontEndPath, 'html');
const uploadsDir = path.join(frontEndPath, 'uploads'); // Correct path for uploads

app.use((req, res, next) => {
    console.log(`Request received: ${req.method} ${req.url}`);
    next();
});

// 1) Make sure 'uploads' directory exists
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true }); // Create Front-ends/uploads if needed
    console.log(`Created directory: ${uploadsDir}`);
} else {
    console.log(`Uploads directory already exists: ${uploadsDir}`);
}

// 2) Core Middleware
app.use(express.urlencoded({ extended: true })); // Handle form data
app.use(express.json()); // Handle JSON request bodies

// --- Session Middleware Setup ---
app.use(session({
    secret: 'your_very_secret_key_change_this_again_and_keep_safe', // Change this secret key
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 2 // 2 hours
     }
}));


// 3) setup multer
const storage = multer.diskStorage({
    // Use the correctly defined uploadsDir path
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({
    storage
}).fields([{ name: 'image1', maxCount: 1 }, { name: 'image2', maxCount: 1 }, { name: 'image3', maxCount: 1 }]);

// 4) MySQL Database Pool
const db = mysql.createPool({
    host: 'localhost',
    user: 'root', // Replace with your DB user
    password: '1234', // Replace with your DB password
    database: 'chomthip_sport', // Replace with your DB name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
}).promise();

// --- Authentication Middleware ---
const checkAdminAuth = (req, res, next) => {
    if (req.session && req.session.isAdmin === true) {
        next(); // Allow access
    } else {
        // Redirect to index.html 
        res.redirect('/index.html?auth_failed=true');
    }
};


// 5) ROUTES
// --- Admin Login Route ---
app.post('/admin/login', async (req, res) => {
    const { username, password } = req.body;
    console.log(`--- Admin Login Attempt (Plain Text): User='${username}' ---`);
    //check if not Username or not password
    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }
    try {
        const [rows] = await db.query(
            'SELECT admin_id, username FROM admin_logins WHERE username = ? AND password = ? AND role = ?',
            [username, password, 'admin']
        );
        if (rows.length > 0) {
            const admin = rows[0];
            req.session.isAdmin = true;
            req.session.adminId = admin.admin_id;
            req.session.adminUsername = admin.username;
            req.session.save(err => {
                //check if save session is error
                if (err) {
                    console.error('Error saving session:', err);
                    return res.status(500).json({ success: false, message: 'Session could not be saved.' });
                }
                console.log(`Admin login successful: ${admin.username}.`);
                res.json({ success: true, redirectUrl: '/admin/products.html' });
            });
        } else {
            console.log(`Admin login failed for username: ${username}.`);
            res.status(401).json({ success: false, message: 'Invalid username or password.' });
        }
        
    } catch (err)  {
        //handle error
        console.error('Admin login database error:', err);
        res.status(500).json({ success: false, message: 'An internal server error occurred during login.' });
    }
});

// --- Admin Logout Route ---
app.post('/admin/logout', (req, res) => {
    const adminUser = req.session.adminUsername || 'Unknown';
    console.log(`--- Admin Logout Attempt: User='${adminUser}' ---`);
    req.session.destroy(err => {
        if (err) {
            console.error('Error destroying session:', err);
            return res.status(500).json({ success: false, message: 'Could not log out.' });
        }
        console.log(`Admin '${adminUser}' logged out successfully.`);
        res.json({ success: true, redirectUrl: '/loginadmin.html' });
    });
});

// POST: Add a new product - PROTECTED
app.post('/add_product', checkAdminAuth, upload, async (req, res) => {
    console.log('--- POST /add_product accessed (Protected) ---');
    const { name, description, price, category, brand, type } = req.body;
    const files = req.files || {};
    // Store relative path for web access
    const image1 = files.image1 ? `/uploads/${files.image1[0].filename}` : null;
    const image2 = files.image2 ? `/uploads/${files.image2[0].filename}` : null;
    const image3 = files.image3 ? `/uploads/${files.image3[0].filename}` : null;
    try {
        const [results] = await db.query(
            `INSERT INTO products (name, description, price, image1_url, image2_url, image3_url, brand, type, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, price, image1, image2, image3, brand, type, category]
        );
        console.log(`Product added with ID: ${results.insertId}`);
        // Redirect using relative path
        res.redirect(`/product_detail/${results.insertId}`);
    } catch (err) {
        //handle error add product
        console.error('Error adding product:', err);
        res.status(500).send('Error adding product');
    }
 });

// GET: Fetch details for a single product
app.get('/api/product/:id', async (req, res) => {
    const productId = parseInt(req.params.id, 10);
    if (isNaN(productId)) return res.status(400).json({ error: 'Invalid product ID' });
    try {
        const [results] = await db.query('SELECT * FROM products WHERE id = ?', [productId]);
        if (results.length === 0) return res.status(404).json({ error: 'Product not found' });
        res.json(results[0]);
    } catch (err) {
        console.error('DB error fetching single product:', err);
        res.status(500).json({ error: 'Database error' });
    }
});

// GET: Fetch multiple products
app.get('/products', async (req, res) => {
    const { searchTerm, category, type, brand, minPrice, maxPrice } = req.query;
    let query = 'SELECT id, name, description, price, category, brand, type, image1_url FROM products WHERE 1=1';
    let params = [];
    if (searchTerm) {
        query += ' AND (LOWER(name) LIKE ? OR LOWER(brand) LIKE ? OR LOWER(category) LIKE ? OR LOWER(type) LIKE ?)';
        const searchTermLike = `%${searchTerm.toLowerCase()}%`;
        params.push(searchTermLike, searchTermLike, searchTermLike, searchTermLike);
    }
    if (category) { query += ' AND LOWER(category) = ?'; params.push(category.toLowerCase()); }
    if (type) { query += ' AND LOWER(type) = ?'; params.push(type.toLowerCase()); }
    if (brand) { query += ' AND TRIM(LOWER(brand)) = LOWER(?)'; params.push(brand.toLowerCase()); }
    if (minPrice && !isNaN(parseFloat(minPrice))) { query += ' AND price >= ?'; params.push(parseFloat(minPrice)); }
    if (maxPrice && !isNaN(parseFloat(maxPrice))) { query += ' AND price <= ?'; params.push(parseFloat(maxPrice)); }
    try {
        const [results] = await db.query(query, params);
        res.json(results);
    } catch (err) {
        console.error('DB error fetching products:', err);
        res.status(500).send('Error fetching products');
    }
});

// get full path for file deletion
const getFullFilePath = (relativePath) => {
    //check if relativePath is false or not a 'string' or not with '/uploads/'
    if (!relativePath || typeof relativePath !== 'string' || !relativePath.startsWith('/uploads/')) {
        return null;
    }
    // path.join handles the separators correctly
    return path.join(projectRoot, relativePath);
};


// PUT: Update an existing product - PROTECTED
app.put('/api/product/:id', checkAdminAuth, upload, async (req, res) => {
    console.log(`--- PUT /api/product/${req.params.id} accessed (Protected) ---`);
    const productId = parseInt(req.params.id, 10);
    if (isNaN(productId)) return res.status(400).json({ error: 'Invalid product ID' });

    const { name, description, price, brand, type, category, old_image1_url, old_image2_url, old_image3_url } = req.body;
    const files = req.files || {};
    const getFilename = (field, oldUrl) => (files[field] ? `/uploads/${files[field][0].filename}` : oldUrl);
    const image1_url = getFilename('image1', old_image1_url) || null;
    const image2_url = getFilename('image2', old_image2_url) || null;
    const image3_url = getFilename('image3', old_image3_url) || null;

     try {
        const [currentProductData] = await db.query('SELECT image1_url, image2_url, image3_url FROM products WHERE id = ?', [productId]);
        if (currentProductData.length > 0) {
             const currentImages = currentProductData[0];
             const urlsToDelete = [];
             if (files.image1 && currentImages.image1_url && currentImages.image1_url !== image1_url) urlsToDelete.push(currentImages.image1_url);
             if (files.image2 && currentImages.image2_url && currentImages.image2_url !== image2_url) urlsToDelete.push(currentImages.image2_url);
             if (files.image3 && currentImages.image3_url && currentImages.image3_url !== image3_url) urlsToDelete.push(currentImages.image3_url);

             urlsToDelete.forEach(relativeUrl => {
                 const fullPath = getFullFilePath(relativeUrl); // Get full path for deletion
                 if (fullPath && fs.existsSync(fullPath)) {
                     fs.unlink(fullPath, err => {
                         if (err) console.error(`Error deleting old image ${fullPath}:`, err);
                         else console.log(`Deleted old image: ${fullPath}`);
                     });
                 } else if (fullPath) {
                     console.warn(`Old image file not found, skipping delete: ${fullPath}`);
                 }
             });
        }

        const [results] = await db.query(
             `UPDATE products SET name = ?, description = ?, price = ?, image1_url = ?, image2_url = ?, image3_url = ?, brand = ?, type = ?, category = ? WHERE id = ?`,
             [name, description, price, image1_url, image2_url, image3_url, brand, type, category, productId]
         );
         if (results.affectedRows === 0) return res.status(404).json({ error: 'Product not found for update' });
         console.log(`Product ${productId} updated successfully.`);
         res.json({ message: 'Product updated successfully' });
     } catch (err) {
         console.error('Error updating product:', err);
         res.status(500).json({ error: 'Error updating product' });
     }
});

// DELETE: Remove a product - PROTECTED
app.delete('/api/product/:id', checkAdminAuth, async (req, res) => {
    console.log(`--- DELETE /api/product/${req.params.id} accessed (Protected) ---`);
    const productId = parseInt(req.params.id, 10);
    if (isNaN(productId)) return res.status(400).json({ error: 'Invalid product ID' });

    try {
         const [productData] = await db.query('SELECT image1_url, image2_url, image3_url FROM products WHERE id = ?', [productId]);
         const [results] = await db.query('DELETE FROM products WHERE id = ?', [productId]);
        // check if product is not found
        if (results.affectedRows === 0) {
            console.log(`Product ${productId} not found for deletion.`);
            return res.status(404).json({ error: 'Product not found for deletion' });
        } else {
             if (productData.length > 0) {
                 const currentImages = productData[0];
                 const relativeImageUrls = [currentImages.image1_url, currentImages.image2_url, currentImages.image3_url];

                 relativeImageUrls.forEach(relativeUrl => {
                     const fullPath = getFullFilePath(relativeUrl); 
                     if (fullPath && fs.existsSync(fullPath)) {
                         fs.unlink(fullPath, (unlinkErr) => {
                             if (unlinkErr) console.error(`Error deleting image file ${fullPath}:`, unlinkErr);
                             else console.log(`Deleted image file: ${fullPath}`);
                         });
                     } else if (fullPath) {
                         console.warn(`Image file not found, skipping delete: ${fullPath}`);
                     }
                 });
             }
             console.log(`Product ${productId} deleted successfully.`);
             res.json({ message: 'Product deleted successfully' });
         }
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ error: 'Error deleting product' });
    }
});

// GET: Auth Status
app.get('/api/auth/status', (req, res) => {
    if (req.session && req.session.isAdmin === true) {
        res.json({ isLoggedIn: true, username: req.session.adminUsername });
    } else {
        res.json({ isLoggedIn: false });
    }
});

// GET: Fetch current admin's profile info - PROTECTED
app.get('/api/admin/profile', checkAdminAuth, async (req, res) => {
    const adminId = req.session.adminId;
    //check if adminId false
    if (!adminId) {
        return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }
    console.log(`Fetching profile for admin ID: ${adminId}`);
    try {
        const [rows] = await db.query(
            `SELECT l.username, i.first_name, i.last_name, i.email, i.age
             FROM admin_logins l
             LEFT JOIN admin_info i ON l.admin_id = i.admin_id
             WHERE l.admin_id = ?`,
            [adminId]
        );
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Admin profile data not found.' });
        }
        const profileData = rows[0];
        res.json({
            success: true,
            profile: {
                username: profileData.username,
                firstName: profileData.first_name || '', lastName: profileData.last_name || '',
                email: profileData.email || '', age: profileData.age || null
            }
        });
    } catch (err) {
        console.error(`Error fetching profile for admin ID ${adminId}:`, err);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
});

// PUT: Update current admin's profile info - PROTECTED
app.put('/api/admin/profile', checkAdminAuth, async (req, res) => {
    const adminId = req.session.adminId;
    const { firstName, lastName } = req.body;
    //check if adminId is false
    if (!adminId) {
        return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }
    //check about firstName or lastName is not 'string' value
    if (typeof firstName !== 'string' || typeof lastName !== 'string' ) {
         return res.status(400).json({ success: false, message: 'First and last name must be strings.' });
    }
    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    //check if trimmedFirstName or trimmedFirstName null
    if (!trimmedFirstName || !trimmedLastName) {
         return res.status(400).json({ success: false, message: 'First and last name cannot be empty.' });
    }
    console.log(`Updating profile for admin ID: ${adminId}`);
    try {
        const [results] = await db.query(
            `INSERT INTO admin_info (admin_id, first_name, last_name)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE first_name = ?, last_name = ?`,
            [adminId, trimmedFirstName, trimmedLastName, trimmedFirstName, trimmedLastName]
        );
        if (results.affectedRows > 0 || results.warningStatus === 0) {
            res.json({ success: true, message: 'Profile updated successfully.' });
        } else {
             res.status(500).json({ success: false, message: 'Profile could not be updated.' });
        }
    } catch (err) {
        console.error(`Error updating profile for admin ID ${adminId}:`, err);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
});


app.use('/uploads', express.static(uploadsDir));


app.use(express.static(frontEndPath));


// --- HTML Page Routes ---
// Define routes for specific HTML files using the htmlPath variable

// --- PROTECTED Admin HTML Pages ---
app.get('/add_product.html', checkAdminAuth, (req, res) => { res.sendFile(path.join(htmlPath, 'add_product.html')); });
app.get('/add_product', checkAdminAuth, (req, res) => { res.sendFile(path.join(htmlPath, 'add_product.html')); }); // Alias
app.get('/admin/products.html', checkAdminAuth, (req, res) => { res.sendFile(path.join(htmlPath, 'admin_product_list.html')); });
app.get('/modify_product.html', checkAdminAuth, (req, res) => { res.sendFile(path.join(htmlPath, 'modify_product.html')); });
app.get('/modify_product', checkAdminAuth, (req, res) => { res.sendFile(path.join(htmlPath, 'modify_product.html')); }); // Alias
app.get('/profile.html', checkAdminAuth, (req, res) => {res.sendFile(path.join(htmlPath, 'profile.html'));});


// --- PUBLIC HTML Pages ---
app.get('/', (req, res) => { res.sendFile(path.join(htmlPath, 'index.html')); });
app.get('/index.html', (req, res) => { res.sendFile(path.join(htmlPath, 'index.html')); }); 
app.get('/search_result.html', (req, res) => { res.sendFile(path.join(htmlPath, 'search_result.html')); });
app.get('/aboutus.html', (req, res) => { res.sendFile(path.join(htmlPath, 'aboutus.html')); });
app.get('/loginadmin.html', (req, res) => { res.sendFile(path.join(htmlPath, 'loginadmin.html')); });
app.get('/product_preview.html', (req, res) => { res.sendFile(path.join(htmlPath, 'product_preview.html')); }); 
app.get('/product_detail/:id', (req, res) => { res.sendFile(path.join(htmlPath, 'product_detail.html')); });
app.get('/product_listing.html', (req, res) => { res.sendFile(path.join(htmlPath, 'product_listing.html')); });
app.get('/product_listing', (req, res) => { res.sendFile(path.join(htmlPath, 'product_listing.html')); }); 
app.get('/location.html', (req, res) => { res.sendFile(path.join(htmlPath, 'location.html')); }); 


// --- Server Start ---
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Project Root: ${projectRoot}`);
    console.log(`Serving static files from: ${frontEndPath}`);
    console.log(`Serving uploads from: ${uploadsDir}`);
    console.log(`Serving HTML from: ${htmlPath}`);
});