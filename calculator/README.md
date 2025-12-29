# Professional Calculator Web Application

A modern, feature-rich calculator web application built with PHP backend, MySQL database, and jQuery frontend.

## Features

### Core Functionality
- ✅ Basic arithmetic operations (addition, subtraction, multiplication, division)
- ✅ Decimal point support
- ✅ Parentheses for complex expressions
- ✅ Clear and delete operations
- ✅ Keyboard input support
- ✅ Calculation history stored in MySQL database
- ✅ Error handling (division by zero, invalid expressions)

### UI/UX Features
- 🎨 Clean, modern interface with professional design
- 🌓 Dark/Light theme toggle with localStorage persistence
- 📱 Fully responsive design (desktop, tablet, mobile)
- ✨ Smooth animations and transitions
- ⌨️ Full keyboard support
- 📊 Interactive calculation history
- 🎯 Click history items to reuse calculations

### Technical Features
- RESTful API architecture
- AJAX calls for all operations
- PDO database connection with prepared statements
- Security features (input validation, SQL injection prevention)
- Error handling and user feedback
- Auto-refresh history every 30 seconds

## Tech Stack

- **Backend:** PHP 7.4+
- **Database:** MySQL 5.7+
- **Frontend:** HTML5, CSS3, jQuery 3.6
- **Architecture:** RESTful API

## Installation

### Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web server (Apache/Nginx)
- PHP PDO MySQL extension

### Setup Instructions

1. **Database Setup**
   ```bash
   # Import the database schema
   mysql -u root -p < config/setup.sql
   ```

2. **Configure Database Connection**
   Edit `config/database.php` and update the database credentials:
   ```php
   private $host = "localhost";
   private $db_name = "calculator_db";
   private $username = "root";
   private $password = "";
   ```

3. **Web Server Configuration**

   **Apache:**
   - Place the calculator folder in your web server's document root
   - Ensure `mod_rewrite` is enabled
   - Access via `http://localhost/calculator/`

   **PHP Built-in Server (Development):**
   ```bash
   cd calculator
   php -S localhost:8000
   ```
   Then access via `http://localhost:8000`

## Project Structure

```
calculator/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Styles with theme support
├── js/
│   └── calculator.js      # jQuery logic and AJAX calls
├── api/
│   ├── calculate.php      # Calculation endpoint
│   ├── history.php        # Get history endpoint
│   └── clear-history.php  # Clear history endpoint
├── config/
│   ├── database.php       # Database connection class
│   └── setup.sql          # Database schema
└── README.md              # This file
```

## API Endpoints

### POST /api/calculate.php
Calculate an expression and store in history.

**Request:**
```json
{
  "expression": "2 + 2 * 3"
}
```

**Response:**
```json
{
  "success": true,
  "expression": "2 + 2 * 3",
  "result": 8
}
```

### GET /api/history.php
Get calculation history.

**Query Parameters:**
- `limit` (optional): Number of records (default: 10, max: 50)

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "id": 1,
      "expression": "2 + 2 * 3",
      "result": "8",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

### DELETE /api/clear-history.php
Clear all calculation history.

**Response:**
```json
{
  "success": true,
  "message": "History cleared successfully"
}
```

## Keyboard Shortcuts

- **Numbers (0-9):** Input numbers
- **Operators (+, -, *, /):** Input operators
- **Decimal (.):** Input decimal point
- **Parentheses ( ):** Input parentheses
- **Enter or =:** Calculate result
- **Backspace:** Delete last character
- **Escape:** Clear all

## Features in Detail

### Theme Toggle
- Light and dark theme support
- Smooth transition animations
- Preference saved in localStorage
- Automatically loads saved theme on page load

### Calculation History
- Stores all calculations in MySQL database
- Displays last 10 calculations by default
- Click any history item to reuse the expression
- Clear history with confirmation dialog
- Auto-refreshes every 30 seconds
- Smooth animations when adding new items

### Error Handling
- Division by zero detection
- Invalid expression validation
- Clear error messages with animations
- Automatic error clearing on new input

### Responsive Design
- Desktop: Side-by-side calculator and history
- Tablet: Stacked layout with full width
- Mobile: Optimized button sizes and spacing
- Touch-friendly interface

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Features

- PDO prepared statements prevent SQL injection
- Input validation on both frontend and backend
- CORS headers for API security
- HTML escaping to prevent XSS attacks
- Server-side expression validation

## Performance

- Lightweight jQuery library
- Minimal HTTP requests
- Efficient database queries with indexes
- CSS animations (hardware accelerated)
- Debounced auto-refresh

## Future Enhancements

Potential features to add:
- Scientific calculator mode
- Export history to CSV
- Calculation sharing
- Memory functions (M+, M-, MR, MC)
- Expression editing
- Multi-line expressions
- User accounts and authentication

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check database credentials in `config/database.php`
- Ensure database exists: `calculator_db`

### API Errors
- Check PHP error logs
- Verify file permissions (755 for directories, 644 for files)
- Ensure PDO MySQL extension is enabled

### Theme Not Persisting
- Check browser localStorage support
- Ensure localStorage is not blocked
- Clear browser cache and try again

## License

This project is open source and available for educational and commercial use.

## Author

Built with ❤️ using PHP, MySQL, and jQuery
