<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->expression) || empty(trim($data->expression))) {
    http_response_code(400);
    echo json_encode(["error" => "Expression is required"]);
    exit();
}

$expression = trim($data->expression);

function evaluateExpression($expr) {
    $expr = str_replace(' ', '', $expr);
    
    if (!preg_match('/^[0-9+\-*\/.()]+$/', $expr)) {
        throw new Exception("Invalid characters in expression");
    }
    
    if (preg_match('/\/0(?![.]|\d)/', $expr)) {
        throw new Exception("Division by zero");
    }
    
    $expr = preg_replace('/(?<=\d)\.(?=\D|$)/', '.0', $expr);
    
    try {
        $result = @eval("return " . $expr . ";");
        
        if ($result === false) {
            throw new Exception("Invalid expression");
        }
        
        if (is_infinite($result)) {
            throw new Exception("Division by zero");
        }
        
        return round($result, 10);
    } catch (ParseError $e) {
        throw new Exception("Invalid expression");
    }
}

try {
    $result = evaluateExpression($expression);
    
    $database = new Database();
    $db = $database->getConnection();
    
    if ($db) {
        $query = "INSERT INTO calculations (expression, result) VALUES (:expression, :result)";
        $stmt = $db->prepare($query);
        $stmt->bindParam(":expression", $expression);
        $resultStr = (string)$result;
        $stmt->bindParam(":result", $resultStr);
        $stmt->execute();
    }
    
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "expression" => $expression,
        "result" => $result
    ]);
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
