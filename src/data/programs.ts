export type ProgramCategory = 'basics' | 'oop-files' | 'web-db';

export interface PhpProgram {
  id: number;
  exNo: string;
  title: string;
  date: string;
  category: ProgramCategory;
  categoryLabel: string;
  fileName: string;
  aim: string;
  code: string;
}

export const PHP_PROGRAMS: PhpProgram[] = [
  {
    id: 1,
    exNo: 'Ex No: 1',
    title: 'String Handling',
    date: '11/7/26',
    category: 'basics',
    categoryLabel: 'Core PHP',
    fileName: 'string handling.php',
    aim: 'To write a PHP program to perform various string handling operations.',
    code: `<?php
$string="Welcome to PHP Programmimg";
echo"<h2>String Handling in PHP</h2>";
echo"Original String:".$string."<br><br>";
echo"Lenght of String:".strlen($string)."<br>";
echo"Uppercase:".strtoupper($string)."<br>";
echo"Lowercase:".strtolower($string)."<br>";
echo"Reversal String:".strrev($string)."<br>";
echo"Word Count:".str_word_count($string)."<br>";
?>`,
  },
  {
    id: 2,
    exNo: 'Ex No: 2',
    title: 'Associative Array',
    date: '11/7/26',
    category: 'basics',
    categoryLabel: 'Core PHP',
    fileName: 'Associativearray.php',
    aim: 'To write a PHP program to implement and display an associative array.',
    code: `<?php
// Associative Array Program

$student = array(
    "Name" => "Aaru",
    "Age" => 24,
    "Department" => "BCA",
    "City" => "Coimbatore",
    "College" => "ABC College"
);

echo "<h2>Student Details</h2>";

echo "Name: " . $student["Name"] . "<br>";
echo "Age: " . $student["Age"] . "<br>";
echo "Department: " . $student["Department"] . "<br>";
echo "City: " . $student["City"] . "<br>";
echo "College: " . $student["College"] . "<br><br>";

echo "<h3>Displaying Using foreach Loop</h3>";

foreach($student as $key => $value)
{
    echo $key . " : " . $value . "<br>";
}
?>`,
  },
  {
    id: 3,
    exNo: 'Ex No: 3',
    title: 'Function in PHP',
    date: '19/7/26',
    category: 'basics',
    categoryLabel: 'Core PHP',
    fileName: 'function.php',
    aim: 'To write a PHP program to demonstrate the use of various built-in functions in PHP.',
    code: `<?php

$name = "Welcome to PHP";
$num1 = 25;
$num2 = 10;
echo "<h2>Various PHP Functions</h2>";

// String Functions
echo "<h3>String Functions</h3>";
echo "Original String: " . $name . "<br>";
echo "Length: " . strlen($name) . "<br>";
echo "Uppercase: " . strtoupper($name) . "<br>";
echo "Lowercase: " . strtolower($name) . "<br>";
echo "Reverse: " . strrev($name) . "<br>";
echo "Word Count: " . str_word_count($name) . "<br><br>";

// Mathematical Functions
echo "<h3>Mathematical Functions</h3>";
echo "Addition: " . ($num1 + $num2) . "<br>";
echo "Maximum: " . max($num1, $num2) . "<br>";
echo "Minimum: " . min($num1, $num2) . "<br>";
echo "Square Root of 25: " . sqrt(25) . "<br>";
echo "Power (5^2): " . pow(5,2) . "<br>";
echo "Random Number: " . rand(1,100) . "<br><br>";

// Date and Time Functions
echo "<h3>Date and Time Functions</h3>";
echo "Current Date: " . date("d-m-Y") . "<br>";
echo "Current Time: " . date("h:i:s A") . "<br>";
echo "Day: " . date("l") . "<br>";
?>`,
  },
  {
    id: 4,
    exNo: 'Ex No: 4',
    title: 'Form Data',
    date: '19/7/26',
    category: 'web-db',
    categoryLabel: 'Web & Database',
    fileName: 'form.php',
    aim: 'To write a PHP program to read and display data submitted through an HTML form.',
    code: `<?php

$name = $_POST["name"];
$age = $_POST["age"];
$department = $_POST["department"];
$email = $_POST["email"];
$mobile = $_POST["mobile"];

echo "<h2>Student Details</h2>";

echo "Name : " . $name . "<br>";
echo "Age : " . $age . "<br>";
echo "Department : " . $department . "<br>";
echo "Email : " . $email . "<br>";
echo "Mobile : " . $mobile . "<br>";

?>`,
  },
  {
    id: 5,
    exNo: 'Ex No: 5',
    title: 'Overloading and Overriding',
    date: '2/8/26',
    category: 'oop-files',
    categoryLabel: 'OOP & Files',
    fileName: 'overloading.php',
    aim: 'To write a PHP program to implement method overloading and method overriding.',
    code: `<?php

// Parent Class
class Student
{
    public function display($name = "Aaru", $age = 24)
    {
        echo "<h2>Method Overloading</h2>";
        echo "Name : " . $name . "<br>";
        echo "Age : " . $age . "<br>";
    }

    public function show()
    {
        echo "<h2>Method Overriding</h2>";
        echo "This is the Student class.<br>";
    }
}

// Child Class
class College extends Student
{
    // Overriding the parent method
    public function show()
    {
        echo "<h2>Method Overriding</h2>";
        echo "This is the College class.<br>";
        echo "Student is studying in college.<br><br>";
    }

    // Overloading-like implementation
    public function display($name = "Aaru", $age = 24, $department = "BCA")
    {
        echo "<h2>Method Overloading</h2>";
        echo "Name : " . $name . "<br>";
        echo "Age : " . $age . "<br>";
        echo "Department : " . $department . "<br><br>";
    }
}

// Creating object of child class
$obj = new College();

// Calling overloaded method
$obj->display("Aaru", 24, "BCA");

// Calling overridden method
$obj->show();

?>`,
  },
  {
    id: 6,
    exNo: 'Ex No: 6',
    title: 'Implement Inheritance',
    date: '2/8/26',
    category: 'oop-files',
    categoryLabel: 'OOP & Files',
    fileName: 'inheritance.php',
    aim: 'To write a PHP program to implement inheritance using classes.',
    code: `<?php

// Parent Class
class Student
{
    public $name = "Aaru";
    public $age = 24;

    public function studentDetails()
    {
        echo "<h2>Student Details</h2>";
        echo "Name : " . $this->name . "<br>";
        echo "Age : " . $this->age . "<br>";
    }
}

// Child Class
class College extends Student
{
    public $department = "BCA";
    public $college = "ABC College";

    public function collegeDetails()
    {
        echo "<h2>College Details</h2>";
        echo "Department : " . $this->department . "<br>";
        echo "College : " . $this->college . "<br>";
    }
}

// Object Creation
$obj = new College();

// Calling Parent Class Function
$obj->studentDetails();

// Calling Child Class Function
$obj->collegeDetails();

?>`,
  },
  {
    id: 7,
    exNo: 'Ex No: 7',
    title: 'File Handling',
    date: '8/8/26',
    category: 'oop-files',
    categoryLabel: 'OOP & Files',
    fileName: 'filehandling.php',
    aim: 'To write a PHP program to perform various file handling operations.',
    code: `<?php

echo "<h2>PHP File Handling</h2>";

// Create and Write to a File
$file = fopen("student.txt", "w");

$data = "Name: Aaru\\n";
$data .= "Age: 24\\n";
$data .= "Department: BCA\\n";
$data .= "College: ABC College\\n";

fwrite($file, $data);
fclose($file);

echo "File created and data written successfully.<br><br>";

// Read the File
$file = fopen("student.txt", "r");

$content = fread($file, filesize("student.txt"));
fclose($file);

echo "<h3>File Contents:</h3>";
echo nl2br($content);

// Append Data
$file = fopen("student.txt", "a");

fwrite($file, "City: Coimbatore\\n");
fclose($file);

echo "<br>Additional data appended successfully.<br>";

?>`,
  },
  {
    id: 8,
    exNo: 'Ex No: 8',
    title: 'Insert, Delete and List Records',
    date: '8/8/26',
    category: 'web-db',
    categoryLabel: 'Web & Database',
    fileName: 'index.php',
    aim: 'To develop a PHP program to create a database and perform insert, delete and list operations on records.',
    code: `<?php

// Connect to MySQL
$conn = mysqli_connect("localhost", "root", "root");

if (!$conn)
{
    die("Connection failed: " . mysqli_connect_error());
}

echo "<h2>PHP Database Operations</h2>";

// Create Database
$sql = "CREATE DATABASE IF NOT EXISTS student_db";

if (mysqli_query($conn, $sql))
{
    echo "Database created successfully.<br>";
}
else
{
    echo "Error creating database.<br>";
}

// Select Database
mysqli_select_db($conn, "student_db");

// Create Table
$sql = "CREATE TABLE IF NOT EXISTS student
(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    department VARCHAR(50),
    city VARCHAR(50)
)";

if (mysqli_query($conn, $sql))
{
    echo "Table created successfully.<br><br>";
}
else
{
    echo "Error creating table.<br>";
}

// Insert Records
$sql = "INSERT INTO student (name, age, department, city)
        VALUES
        ('Aaru', 24, 'BCA', 'Coimbatore'),
        ('Avinash', 25, 'BCA', 'Chennai'),
        ('Swetha', 23, 'BCA', 'Madurai')";

if (mysqli_query($conn, $sql))
{
    echo "Records inserted successfully.<br><br>";
}
else
{
    echo "Error inserting records.<br>";
}

// Delete Record
$sql = "DELETE FROM student WHERE id = 2";

if (mysqli_query($conn, $sql))
{
    echo "Record deleted successfully.<br><br>";
}
else
{
    echo "Error deleting record.<br>";
}

// Display / List Records
echo "<h3>Student Records</h3>";

$sql = "SELECT * FROM student";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0)
{
    echo "<table border='1' cellpadding='10'>";
    echo "<tr>";
    echo "<th>ID</th>";
    echo "<th>Name</th>";
    echo "<th>Age</th>";
    echo "<th>Department</th>";
    echo "<th>City</th>";
    echo "</tr>";

    while ($row = mysqli_fetch_assoc($result))
    {
        echo "<tr>";
        echo "<td>" . $row["id"] . "</td>";
        echo "<td>" . $row["name"] . "</td>";
        echo "<td>" . $row["age"] . "</td>";
        echo "<td>" . $row["department"] . "</td>";
        echo "<td>" . $row["city"] . "</td>";
        echo "</tr>";
    }

    echo "</table>";
}
else
{
    echo "No records found.";
}

// Close Connection
mysqli_close($conn);

?>`,
  },
  {
    id: 9,
    exNo: 'Ex No: 9',
    title: 'Implement Cookies',
    date: '22/8/26',
    category: 'web-db',
    categoryLabel: 'Web & Database',
    fileName: 'cookies.php',
    aim: 'To write a PHP program to implement and demonstrate cookies.',
    code: `<?php

// Set Cookie
setcookie("username", "Aaru", time() + 3600, "/");

echo "<h2>PHP Cookie Implementation</h2>";

echo "Cookie has been created successfully.<br><br>";

// Check whether cookie exists
if (isset($_COOKIE["username"]))
{
    echo "Cookie Name: username<br>";
    echo "Cookie Value: " . $_COOKIE["username"] . "<br>";
}
else
{
    echo "Cookie is created. Please refresh the page to view the cookie value.";
}

?>`,
  },
  {
    id: 10,
    exNo: 'Ex No: 10',
    title: 'Drawing Images on a Webpage',
    date: '22/8/26',
    category: 'web-db',
    categoryLabel: 'Web & Database',
    fileName: 'imageonwebpage.php',
    aim: 'To write a PHP program for drawing an image on a webpage.',
    code: `echo "</head>";

<?php

$image = imagecreatetruecolor(500, 300);

$white = imagecolorallocate($image, 255, 255, 255);
$blue = imagecolorallocate($image, 0, 0, 255);
$red = imagecolorallocate($image, 255, 0, 0);

imagefill($image, 0, 0, $white);

imagerectangle($image, 100, 50, 400, 250, $blue);

imageellipse($image, 250, 150, 150, 150, $red);

header("Content-Type: image/png");

imagepng($image);

imagedestroy($image); >Drawing Image on Webpage</title>";

?>`,
  },
];
