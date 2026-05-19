<?php
// Try multiple passwords for MySQL 8
$passwords = ['', 'root', 'mysql', 'password', 'admin', '123456'];
foreach ($passwords as $pw) {
    try {
        $p = new PDO('mysql:host=127.0.0.1;port=3306', 'root', $pw);
        echo "Connected with password: '$pw'\n";
        $r = $p->query("SELECT VERSION() AS v")->fetch();
        echo "MySQL Version: " . $r['v'] . "\n";
        exit;
    } catch (Exception $e) {
        echo "Password '$pw' failed: " . $e->getMessage() . "\n";
    }
}
echo "\nNone worked. Try starting XAMPP MySQL properly.\n";
