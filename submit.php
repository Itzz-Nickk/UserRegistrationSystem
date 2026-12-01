<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    echo "Registration Successful";
} else {
    http_response_code(405);
    echo "Registration Failed";
}
?>