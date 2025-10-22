<?php
include 'db.php';

// Handle delete action
if (isset($_GET['delete'])) {
    $id = intval($_GET['delete']);
    $conn->query("DELETE FROM contacts WHERE id=$id");
    header("Location: view_contacts.php");
    exit;
}

// Fetch all messages
$result = $conn->query("SELECT * FROM contacts ORDER BY created_at DESC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>View Messages - Ken's Coffee Shop</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #fdfaf6;
      color: #3e2723;
      padding: 20px;
    }
    h1 {
      text-align: center;
      color: #3e2723;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
      background: #fff;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
    th, td {
      padding: 12px;
      border: 1px solid #ccc;
      text-align: left;
    }
    th {
      background: #6d4c41;
      color: #fff;
    }
    tr:nth-child(even) {
      background: #f8f5f2;
    }
    .delete-btn {
      padding: 6px 10px;
      background: #c62828;
      color: #fff;
      border-radius: 6px;
      text-decoration: none;
      font-size: 0.9rem;
    }
    .delete-btn:hover {
      background: #8e0000;
    }
    .back-link {
      display: inline-block;
      margin-top: 20px;
      padding: 10px 15px;
      background: #6d4c41;
      color: #fff;
      border-radius: 8px;
      text-decoration: none;
    }
    .back-link:hover {
      background: #3e2723;
    }
  </style>
</head>
<body>
  <h1>Customer Messages</h1>
  <table>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Message</th>
      <th>Sent At</th>
      <th>Action</th>
    </tr>
    <?php while($row = $result->fetch_assoc()): ?>
      <tr>
        <td><?= $row['id']; ?></td>
        <td><?= htmlspecialchars($row['name']); ?></td>
        <td><?= nl2br(htmlspecialchars($row['message'])); ?></td>
        <td><?= $row['created_at']; ?></td>
        <td>
          <a href="view_contacts.php?delete=<?= $row['id']; ?>" 
             class="delete-btn" 
             onclick="return confirm('Are you sure you want to delete this message?');">
             Delete
          </a>
        </td>
      </tr>
    <?php endwhile; ?>
  </table>
  <a href="index.html" class="back-link">⬅ Back to Coffee Shop</a>
</body>
</html>
<?php $conn->close(); ?>
