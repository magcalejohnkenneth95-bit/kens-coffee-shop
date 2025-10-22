<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fullname = $_POST['custName'];
    $email = $_POST['custEmail'];
    $address = $_POST['custAddress'];
    $items = $_POST['orderItems'];
    $total = $_POST['orderTotal'];

    $stmt = $conn->prepare("INSERT INTO orders (fullname, email, address, items, total) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $fullname, $email, $address, $items, $total);

    if ($stmt->execute()) {
        echo "success";
    } else {
        echo "error";
    }
    $stmt->close();
    $conn->close();
}
?>
