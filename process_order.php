<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fullname = $_POST['fullname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $items = $_POST['items'];
    $total = $_POST['total'];

    $sql = "INSERT INTO orders (fullname, email, address, items, total)
            VALUES ('$fullname', '$email', '$address', '$items', '$total')";

    if ($conn->query($sql) === TRUE) {
        echo "success";
    } else {
        echo "Error: " . $conn->error;
    }
    $conn->close();
}
?>
