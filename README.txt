Chomthip Sport – Online Store Project

Chomthip Sport is an online store designed to offer a seamless shopping experience for sports equipment. The platform includes a customer-facing website and an admin interface for managing products and store data.

Project Includes:
- A website for customers to browse, search, and view sports products.
- An admin dashboard to manage products (add, modify, delete) and view admin profiles.
- A backend server built with Node.js and Express for handling data, sessions, and API requests.
- A MySQL database to store product details and admin login information.

Team Members:
- Phutharin Iamsaad
- Sorayot Udomkijkosol
- Muhummadcharif Kapa
- Sirawit Noomanoch
- Supanut Khiewmeesuan

Features:
- Home Page: Displays featured products and navigation (Front-ends/html/index.html)
- Product Listing Page: Displays products by category/type (Front-ends/html/product_listing.html)
- Search Results Page: Shows products based on search input with filters (Front-ends/html/search_result.html)
- Product Detail Page: Product details, images, and descriptions (Front-ends/html/product_detail.html)
- About Us Page: Info about the store (Front-ends/html/aboutus.html)
- Admin Login Page: Secure login for administrators (Front-ends/html/loginadmin.html)
- Admin Product List: Admin view for all products (Front-ends/html/admin_product_list.html)
- Add Product Page: Add new products (Front-ends/html/add_product.html)
- Modify Product Page: Edit product info (Front-ends/html/modify_product.html)
- Admin Profile Page: Admin can update profile info (Front-ends/html/profile.html)
- Backend API: Handles data requests (Webservices/app.js)
- Database: MySQL for product and admin data

Technologies and Libraries:
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL (mysql2)
- File Uploads: multer
- Sessions: express-session
- Other: cookie-parser

Setup Instructions:
1. Download the project files.
2. Navigate to the project directory.
3. Move `secX_grY_fe_src` and `secX_grY_ws_src` into the same folder.
4. Run the MySQL  script secX_grY_database.sql (sample data images are already included in secX_grY_fe_src/uploads).
5. Install dependencies:

   npm install cookie-parser express express-session multer sqlite3

How to Run:
1. Open a terminal and run:
   node app.js

2. In your browser, go to: http://localhost:8081/

Website Usage Guide:

As a Customer:
- You can browse/search for products but not access admin pages.
1. Open http://localhost:8081/
2. Browse or search products.
3. Click a product to view details.

As an Admin:
1. Open http://localhost:8081/
2. Click the profile icon (top left) to go to the login page.
3. Use these credentials:
   - Username: admin
   - Password: 123
4. After login, access the product list and add/modify pages from the side menu.
5. You can also edit your profile info from the profile page.

Expected Directory Structure:

│   app.js                    #
│   package.json              #
│   package-lock.json         # (Generated after npm install)    #
│   database.sql              #
│   README.txt                #
│ 
│   
├───fonts                 #
│   	OFL.txt               #
│   	Sansation-Bold.ttf    #
│   	Sansation-BoldItalic.ttf #
│   	Sansation-Italic.ttf  #
│   	Sansation-Light.ttf   #
│   	Sansation-LightItalic.ttf #
│   	Sansation-Regular.ttf #
│   	
├───html                  #
│   	aboutus.html          #
│   	add_product.html      #
│   	admin_product_list.html #
│   	index.html            #
│   	location.html         #
│   	loginadmin.html       #
│   	modify_product.html   #
│   	product_detail.html   #
│   	product_listing.html  #
│   	profile.html          #
│   	search_result.html    #
│   
├───images                #
│   	bagpack_icon.png      #
│    	banner1.jpg           #
│   	banner2.jpg           #
│  	banner3.jpg           #
│   	default_profile_icon.png #
│   	heart_icon.png        #
│   	home.png              #
│   	logo.png              #
│   	menu_icon.png         #
│   	position.png          #
│   	preview_arrow.png     #
│   	test1.jpg             #
│   	test2.jpg             #
│   	test3.jpg             #
│   
├───js                    #
│   	account_icon_handler.js #
│   	auth-check.js         #
│   	login_admin_handler.js #
│   	product_listing.js    #
│   	profile_handler.js    #
│   	search_handler.js     #
│   	sidenav.js            #
│   	suggestion_box.js     #
│   
│   
├───styles                #
│   	detailstyles.css      #
│   	loginstyles.css       #
│   	styles.css            #
│   
└───uploads               # 
        Product image
