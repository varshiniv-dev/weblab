
<?php
$f = "visit.txt";

// Check file and update visitor count
$c = file_exists($f) ? (int)file_get_contents($f) + 1 : 1;

// Save visitor count
file_put_contents($f, $c);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Visitor Counter</title>

    <style>
        body {
            text-align: center;
            font-family: Arial;
            background: #eef;
            padding-top: 100px;
        }

        h1 {
            color: blue;
        }

        h2 {
            color: green;
        }
    </style>
</head>

<body>
    <h1>Welcome to My Website</h1>

    <h2>Visitor Count: <?php echo $c; ?></h2>

    <p>Thank you for visiting!</p>
</body>
</html>
