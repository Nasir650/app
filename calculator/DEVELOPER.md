# Developer Documentation

Complete technical documentation for developers working on the calculator application.

## Architecture Overview

### System Design

```
┌─────────────┐      AJAX/JSON      ┌──────────────┐      PDO      ┌─────────┐
│             │ ─────────────────>  │              │ ────────────> │         │
│   Frontend  │                     │   PHP API    │               │  MySQL  │
│ (HTML/CSS/  │ <─────────────────  │   Backend    │ <──────────── │   DB    │
│   jQuery)   │      Response       │              │    Results    │         │
└─────────────┘                     └──────────────┘               └─────────┘
```

### Technology Stack

**Frontend:**
- HTML5 for structure
- CSS3 with custom properties (CSS variables) for theming
- jQuery 3.6 for DOM manipulation and AJAX
- LocalStorage for theme persistence

**Backend:**
- PHP 7.4+ with PDO for database access
- RESTful API design
- JSON request/response format
- Prepared statements for security

**Database:**
- MySQL 5.7+ 
- InnoDB engine for ACID compliance
- Indexed timestamp for fast queries

## Project Structure

```
calculator/
│
├── index.html              # Main application entry point
│
├── css/
│   └── style.css          # All styles with theme support
│
├── js/
│   └── calculator.js      # Frontend logic and AJAX handlers
│
├── api/                   # Backend API endpoints
│   ├── calculate.php      # POST - Perform calculation
│   ├── history.php        # GET - Retrieve history
│   └── clear-history.php  # DELETE - Clear all history
│
├── config/
│   ├── database.php       # Database connection class
│   └── setup.sql          # Database schema
│
├── .htaccess             # Apache configuration
├── install.sh            # Automated installation script
├── test-connection.php   # Connection testing utility
├── README.md             # User documentation
├── QUICKSTART.md         # Quick start guide
└── DEVELOPER.md          # This file
```

## Code Architecture

### Frontend (calculator.js)

**Main Components:**

1. **State Management**
   - `currentExpression`: Current input expression
   - `displayValue`: Value shown on display
   - `isError`: Error state flag

2. **Core Functions**
   - `updateDisplay()`: Updates UI display
   - `clear()`: Resets calculator state
   - `appendValue()`: Adds to expression
   - `calculate()`: Sends calculation request
   - `loadHistory()`: Fetches calculation history

3. **Event Handlers**
   - Button clicks
   - Keyboard input
   - History item clicks
   - Theme toggle

**AJAX Communication:**
```javascript
$.ajax({
    url: API_BASE_URL + 'calculate.php',
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify({ expression: expr }),
    success: function(response) { /* ... */ },
    error: function(xhr) { /* ... */ }
});
```

### Backend API

#### 1. calculate.php

**Purpose:** Evaluate mathematical expressions and store results

**Method:** POST

**Request:**
```json
{
  "expression": "2 + 2 * 3"
}
```

**Process:**
1. Validate input (character whitelist)
2. Check for division by zero
3. Evaluate using PHP's eval (safely)
4. Store in database
5. Return result

**Response (Success):**
```json
{
  "success": true,
  "expression": "2 + 2 * 3",
  "result": 8
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Division by zero"
}
```

**Security Features:**
- Input validation with regex
- Character whitelist
- Division by zero detection
- Try-catch error handling
- Prepared statements for SQL

#### 2. history.php

**Purpose:** Retrieve calculation history

**Method:** GET

**Query Parameters:**
- `limit` (optional): Max records (default: 10, max: 50)

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "id": 1,
      "expression": "2 + 2",
      "result": "4",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

#### 3. clear-history.php

**Purpose:** Delete all calculation history

**Method:** DELETE

**Response:**
```json
{
  "success": true,
  "message": "History cleared successfully"
}
```

### Database Schema

```sql
CREATE TABLE calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    expression VARCHAR(255) NOT NULL,
    result VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Design Decisions:**
- `id`: Auto-increment primary key for uniqueness
- `expression`: VARCHAR(255) sufficient for calculator expressions
- `result`: VARCHAR(50) to handle large numbers and decimals
- `created_at`: Automatic timestamp for sorting
- `INDEX`: Speeds up ORDER BY queries
- `InnoDB`: ACID compliance, foreign key support
- `utf8mb4`: Full Unicode support

## Theming System

### CSS Custom Properties

```css
:root {
    --primary: #6366f1;
    --bg: #ffffff;
    --text: #1e293b;
    /* ... more variables ... */
}

[data-theme="dark"] {
    --primary: #818cf8;
    --bg: #0f172a;
    --text: #f1f5f9;
    /* ... dark theme overrides ... */
}
```

### Theme Toggle Implementation

**JavaScript:**
```javascript
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}
```

**Persistence:**
- Theme preference saved to `localStorage`
- Loaded on page load
- Survives browser restarts

## Security Considerations

### Input Validation

**Frontend:**
- Operator handling prevents duplicate operators
- Decimal point validation
- Character filtering via regex

**Backend:**
```php
if (!preg_match('/^[0-9+\-*\/.()]+$/', $expr)) {
    throw new Exception("Invalid characters");
}
```

### SQL Injection Prevention

**Using PDO Prepared Statements:**
```php
$query = "INSERT INTO calculations (expression, result) 
          VALUES (:expression, :result)";
$stmt = $db->prepare($query);
$stmt->bindParam(":expression", $expression);
$stmt->bindParam(":result", $result);
$stmt->execute();
```

### XSS Prevention

**HTML Escaping:**
```javascript
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
}
```

### CORS Headers

```php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
```

## Performance Optimization

### Frontend

1. **Minimal DOM Manipulation**
   - Batch updates
   - Use jQuery efficiently
   - Debounced auto-refresh (30s)

2. **CSS Animations**
   - Hardware-accelerated transforms
   - Will-change hints where needed
   - Transitions instead of JS animations

3. **Event Delegation**
   - Single listener for history items
   - Efficient keyboard handling

### Backend

1. **Database Queries**
   - Indexed timestamp column
   - LIMIT clause to prevent large result sets
   - Prepared statement caching

2. **Response Size**
   - JSON format (minimal overhead)
   - Limit history results (max 50)

## Testing

### Manual Testing Checklist

**Calculator Functions:**
- [ ] Basic arithmetic (+, -, *, /)
- [ ] Decimal numbers
- [ ] Parentheses
- [ ] Multiple operations
- [ ] Division by zero error
- [ ] Clear function
- [ ] Delete function

**Keyboard Input:**
- [ ] Number keys (0-9)
- [ ] Operator keys (+, -, *, /)
- [ ] Enter to calculate
- [ ] Escape to clear
- [ ] Backspace to delete

**History:**
- [ ] Calculations saved
- [ ] History loads correctly
- [ ] Click to reuse expression
- [ ] Clear history function
- [ ] Auto-refresh works

**Theme:**
- [ ] Toggle between light/dark
- [ ] Preference persists
- [ ] Smooth transitions

**Responsive:**
- [ ] Desktop layout
- [ ] Tablet layout
- [ ] Mobile layout
- [ ] Touch interactions

### API Testing

**Using curl:**

```bash
# Test calculation
curl -X POST http://localhost:8000/api/calculate.php \
  -H "Content-Type: application/json" \
  -d '{"expression":"2+2"}'

# Get history
curl http://localhost:8000/api/history.php

# Clear history
curl -X DELETE http://localhost:8000/api/clear-history.php
```

## Adding New Features

### Example: Add Scientific Functions

1. **Update Frontend (calculator.js)**
```javascript
// Add new buttons for sin, cos, tan
function calculateScientific(func, value) {
    // Implementation
}
```

2. **Update Backend (calculate.php)**
```php
// Add support for scientific functions
function evaluateScientific($expr) {
    // Add math functions
}
```

3. **Update UI (index.html + style.css)**
```html
<!-- Add scientific calculator mode toggle -->
<button id="scientificMode">Scientific</button>
```

## Deployment

### Production Checklist

- [ ] Update database credentials
- [ ] Enable HTTPS
- [ ] Set `display_errors = Off` in PHP
- [ ] Add rate limiting
- [ ] Set up database backups
- [ ] Configure error logging
- [ ] Optimize images/assets
- [ ] Enable Gzip compression
- [ ] Set cache headers
- [ ] Add monitoring

### Environment Variables

For production, use environment variables:

```php
// config/database.php
private $host = getenv('DB_HOST') ?: 'localhost';
private $db_name = getenv('DB_NAME') ?: 'calculator_db';
private $username = getenv('DB_USER') ?: 'root';
private $password = getenv('DB_PASS') ?: '';
```

## Common Issues & Solutions

### Issue: "Connection Error"

**Cause:** Database not configured or MySQL not running

**Solution:**
1. Check MySQL is running: `systemctl status mysql`
2. Verify credentials in `config/database.php`
3. Run `test-connection.php`

### Issue: "Call to undefined function mysql_connect"

**Cause:** Using old MySQL extension instead of PDO

**Solution:** Use PDO (already implemented)

### Issue: API returns 404

**Cause:** Incorrect URL or mod_rewrite not enabled

**Solution:**
1. Check Apache mod_rewrite: `a2enmod rewrite`
2. Verify .htaccess is being read
3. Use full path: `/api/calculate.php`

## Contributing

### Code Style

**PHP:**
- PSR-12 coding standard
- 4 spaces indentation
- Opening braces on same line
- Type hints where applicable

**JavaScript:**
- Consistent jQuery style
- Semicolons required
- ES5 compatibility
- Clear variable names

**CSS:**
- BEM-like naming
- Mobile-first approach
- CSS variables for theming
- Comments for sections

### Git Workflow

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Commit with clear message
5. Submit pull request

## Resources

- [PHP PDO Documentation](https://www.php.net/manual/en/book.pdo.php)
- [jQuery Documentation](https://api.jquery.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Support

For questions or issues:
1. Check this documentation
2. Run `test-connection.php`
3. Check browser console
4. Check PHP error logs
5. Review commit history

---

**Happy Coding! 🚀**
