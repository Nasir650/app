#!/bin/bash

echo "=========================================="
echo "Calculator App - Installation Script"
echo "=========================================="
echo ""

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    exit 1
fi

echo "✅ MySQL found"

# Check if PHP is installed
if ! command -v php &> /dev/null; then
    echo "❌ PHP is not installed. Please install PHP first."
    exit 1
fi

echo "✅ PHP found ($(php -v | head -n 1))"

# Prompt for MySQL credentials
echo ""
echo "Please enter MySQL root credentials:"
read -p "MySQL Host [localhost]: " MYSQL_HOST
MYSQL_HOST=${MYSQL_HOST:-localhost}

read -p "MySQL Username [root]: " MYSQL_USER
MYSQL_USER=${MYSQL_USER:-root}

read -sp "MySQL Password: " MYSQL_PASS
echo ""

# Test MySQL connection
echo ""
echo "Testing MySQL connection..."
mysql -h"$MYSQL_HOST" -u"$MYSQL_USER" -p"$MYSQL_PASS" -e "SELECT 1;" &> /dev/null

if [ $? -ne 0 ]; then
    echo "❌ Failed to connect to MySQL. Please check your credentials."
    exit 1
fi

echo "✅ MySQL connection successful"

# Create database
echo ""
echo "Creating database and tables..."
mysql -h"$MYSQL_HOST" -u"$MYSQL_USER" -p"$MYSQL_PASS" < config/setup.sql

if [ $? -eq 0 ]; then
    echo "✅ Database and tables created successfully"
else
    echo "❌ Failed to create database and tables"
    exit 1
fi

# Update database configuration
echo ""
echo "Updating database configuration..."

cat > config/database.php << EOF
<?php
class Database {
    private \$host = "$MYSQL_HOST";
    private \$db_name = "calculator_db";
    private \$username = "$MYSQL_USER";
    private \$password = "$MYSQL_PASS";
    private \$conn;

    public function getConnection() {
        \$this->conn = null;

        try {
            \$this->conn = new PDO(
                "mysql:host=" . \$this->host . ";dbname=" . \$this->db_name,
                \$this->username,
                \$this->password
            );
            \$this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            \$this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch(PDOException \$e) {
            echo "Connection Error: " . \$e->getMessage();
        }

        return \$this->conn;
    }
}
EOF

echo "✅ Configuration updated"

# Check if we can start PHP server
echo ""
echo "=========================================="
echo "Installation Complete! 🎉"
echo "=========================================="
echo ""
echo "To start the calculator app:"
echo ""
echo "Option 1 - PHP Built-in Server:"
echo "  php -S localhost:8000"
echo "  Then visit: http://localhost:8000"
echo ""
echo "Option 2 - Apache/Nginx:"
echo "  Copy this folder to your web server's document root"
echo "  Access via your web server URL"
echo ""
echo "=========================================="
