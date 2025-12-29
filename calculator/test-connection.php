<?php
/**
 * Database Connection Test Script
 * 
 * This script tests the database connection and displays
 * system information useful for troubleshooting.
 */

header("Content-Type: text/html; charset=UTF-8");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator - Connection Test</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            background: white;
            border-radius: 16px;
            padding: 40px;
            max-width: 600px;
            width: 100%;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        
        h1 {
            color: #333;
            margin-bottom: 30px;
            font-size: 28px;
        }
        
        .test-item {
            padding: 16px;
            margin-bottom: 16px;
            border-radius: 8px;
            border-left: 4px solid #ddd;
        }
        
        .test-item.success {
            background: #d1fae5;
            border-left-color: #10b981;
        }
        
        .test-item.error {
            background: #fee2e2;
            border-left-color: #ef4444;
        }
        
        .test-item.info {
            background: #dbeafe;
            border-left-color: #3b82f6;
        }
        
        .test-label {
            font-weight: 600;
            margin-bottom: 4px;
            color: #333;
        }
        
        .test-value {
            color: #666;
            font-size: 14px;
        }
        
        .icon {
            display: inline-block;
            margin-right: 8px;
        }
        
        .btn {
            display: inline-block;
            margin-top: 20px;
            padding: 12px 24px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: transform 0.2s;
        }
        
        .btn:hover {
            transform: translateY(-2px);
        }
        
        pre {
            background: #f3f4f6;
            padding: 12px;
            border-radius: 6px;
            overflow-x: auto;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧪 Calculator Connection Test</h1>
        
        <?php
        // Test 1: PHP Version
        echo '<div class="test-item info">';
        echo '<div class="test-label"><span class="icon">🐘</span>PHP Version</div>';
        echo '<div class="test-value">' . PHP_VERSION . '</div>';
        echo '</div>';
        
        // Test 2: PDO MySQL Extension
        echo '<div class="test-item ' . (extension_loaded('pdo_mysql') ? 'success' : 'error') . '">';
        echo '<div class="test-label"><span class="icon">' . (extension_loaded('pdo_mysql') ? '✅' : '❌') . '</span>PDO MySQL Extension</div>';
        echo '<div class="test-value">' . (extension_loaded('pdo_mysql') ? 'Installed' : 'Not Installed') . '</div>';
        echo '</div>';
        
        // Test 3: Database Connection
        $dbConnected = false;
        $dbError = '';
        
        if (file_exists('config/database.php')) {
            include_once 'config/database.php';
            
            try {
                $database = new Database();
                $db = $database->getConnection();
                
                if ($db) {
                    $dbConnected = true;
                    
                    // Test query
                    $stmt = $db->query("SELECT COUNT(*) as count FROM calculations");
                    $result = $stmt->fetch();
                    $recordCount = $result['count'];
                }
            } catch (Exception $e) {
                $dbError = $e->getMessage();
            }
        } else {
            $dbError = 'config/database.php not found';
        }
        
        echo '<div class="test-item ' . ($dbConnected ? 'success' : 'error') . '">';
        echo '<div class="test-label"><span class="icon">' . ($dbConnected ? '✅' : '❌') . '</span>Database Connection</div>';
        echo '<div class="test-value">' . ($dbConnected ? 'Connected' : 'Failed: ' . htmlspecialchars($dbError)) . '</div>';
        echo '</div>';
        
        if ($dbConnected) {
            echo '<div class="test-item info">';
            echo '<div class="test-label"><span class="icon">📊</span>Records in Database</div>';
            echo '<div class="test-value">' . $recordCount . ' calculation(s)</div>';
            echo '</div>';
        }
        
        // Test 4: File Permissions
        $files = [
            'config/database.php' => file_exists('config/database.php'),
            'api/calculate.php' => file_exists('api/calculate.php'),
            'api/history.php' => file_exists('api/history.php'),
            'api/clear-history.php' => file_exists('api/clear-history.php'),
        ];
        
        $allFilesExist = !in_array(false, $files);
        
        echo '<div class="test-item ' . ($allFilesExist ? 'success' : 'error') . '">';
        echo '<div class="test-label"><span class="icon">' . ($allFilesExist ? '✅' : '❌') . '</span>Required Files</div>';
        echo '<div class="test-value">';
        foreach ($files as $file => $exists) {
            echo $file . ': ' . ($exists ? 'Found' : 'Missing') . '<br>';
        }
        echo '</div>';
        echo '</div>';
        
        // Test 5: Server Information
        echo '<div class="test-item info">';
        echo '<div class="test-label"><span class="icon">🖥️</span>Server Information</div>';
        echo '<div class="test-value">';
        echo 'Server Software: ' . ($_SERVER['SERVER_SOFTWARE'] ?? 'Unknown') . '<br>';
        echo 'Document Root: ' . ($_SERVER['DOCUMENT_ROOT'] ?? 'Unknown') . '<br>';
        echo 'PHP SAPI: ' . php_sapi_name();
        echo '</div>';
        echo '</div>';
        
        // Summary
        if ($dbConnected && $allFilesExist && extension_loaded('pdo_mysql')) {
            echo '<div class="test-item success">';
            echo '<div class="test-label"><span class="icon">🎉</span>Overall Status</div>';
            echo '<div class="test-value">All tests passed! Your calculator is ready to use.</div>';
            echo '</div>';
            echo '<a href="index.html" class="btn">Open Calculator →</a>';
        } else {
            echo '<div class="test-item error">';
            echo '<div class="test-label"><span class="icon">⚠️</span>Overall Status</div>';
            echo '<div class="test-value">Some tests failed. Please fix the issues above before using the calculator.</div>';
            echo '</div>';
        }
        ?>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 14px; color: #666;">
            💡 <strong>Tip:</strong> If you see errors, check the README.md file for setup instructions.
        </div>
    </div>
</body>
</html>
