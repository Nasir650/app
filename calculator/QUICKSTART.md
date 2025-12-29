# Quick Start Guide

Get your calculator up and running in 5 minutes!

## 🚀 Quick Setup (Recommended)

### Using the Installation Script

1. **Navigate to the calculator directory:**
   ```bash
   cd calculator
   ```

2. **Run the installation script:**
   ```bash
   ./install.sh
   ```

3. **Follow the prompts** to enter your MySQL credentials

4. **Start the server:**
   ```bash
   php -S localhost:8000
   ```

5. **Open your browser:**
   ```
   http://localhost:8000
   ```

That's it! 🎉

---

## 📋 Manual Setup

If you prefer to set up manually:

### Step 1: Create Database

```bash
mysql -u root -p
```

Then run:
```sql
CREATE DATABASE calculator_db;
USE calculator_db;

CREATE TABLE calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    expression VARCHAR(255) NOT NULL,
    result VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at DESC)
);

EXIT;
```

### Step 2: Configure Database Connection

Edit `config/database.php` and update your credentials:
```php
private $host = "localhost";
private $db_name = "calculator_db";
private $username = "root";        // Your MySQL username
private $password = "";            // Your MySQL password
```

### Step 3: Test Connection

Visit: `http://localhost:8000/test-connection.php`

All checks should pass ✅

### Step 4: Start Using

Open: `http://localhost:8000/index.html`

---

## 🐳 Docker Setup (Optional)

Coming soon! We're working on a Docker setup for even easier deployment.

---

## 🔧 Troubleshooting

### Can't connect to database?
- ✅ Make sure MySQL is running
- ✅ Check credentials in `config/database.php`
- ✅ Verify database exists: `SHOW DATABASES;`

### Getting 404 errors?
- ✅ Make sure you're in the calculator directory
- ✅ Check that all files are present
- ✅ Try using full URL: `http://localhost:8000/index.html`

### API not working?
- ✅ Check PHP PDO extension: `php -m | grep pdo`
- ✅ Look at PHP error logs
- ✅ Verify file permissions (755 for directories, 644 for files)

### Still having issues?
Run the connection test: `http://localhost:8000/test-connection.php`

---

## 📱 Using the Calculator

### Basic Operations
- Click buttons or use keyboard
- Press `=` or `Enter` to calculate
- Press `C` or `Escape` to clear
- Press `⌫` or `Backspace` to delete last character

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| 0-9 | Number input |
| + - * / | Operators |
| . | Decimal point |
| ( ) | Parentheses |
| Enter or = | Calculate |
| Backspace | Delete |
| Escape | Clear |

### History Features
- ✅ All calculations are automatically saved
- ✅ Click any history item to reuse it
- ✅ Clear history with the trash button
- ✅ History auto-refreshes every 30 seconds

### Theme Toggle
- 🌞 Click the sun/moon icon to switch themes
- 🌙 Your preference is saved automatically

---

## 🎯 What's Next?

1. **Explore the code** - Check out the well-organized file structure
2. **Customize** - Modify colors in `css/style.css`
3. **Extend** - Add new features using the API endpoints
4. **Deploy** - Move to production server when ready

---

## 📚 Need More Help?

- 📖 Read the full [README.md](README.md)
- 🧪 Run [test-connection.php](test-connection.php) to diagnose issues
- 💻 Check the browser console for JavaScript errors
- 🔍 Look at PHP error logs for backend issues

---

## ✨ Features at a Glance

✅ Clean, modern UI  
✅ Dark/Light theme  
✅ Fully responsive  
✅ Keyboard support  
✅ Calculation history  
✅ MySQL persistence  
✅ Error handling  
✅ RESTful API  
✅ Smooth animations  
✅ Security features  

---

**Enjoy your calculator! 🧮**
