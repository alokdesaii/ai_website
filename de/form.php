<?php
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $fax = $_POST['fax'];
    $country = $_POST['country'];
    $subject = $_POST['subject'];
    $message = $_POST['message'];
    $from = $email; 
    $to = 'artindia67@gmail.com'; 
    $subject = 'Enquiry for Art India';
    $body = "From: $name\n\nE-Mail: $email\n\nPhone.no: $phone\n\nFax.no: $fax\n\nCountry: $country\n\nSubject: $subject\n\nMessage:\n$message";
								 
    if (mail ($to, $subject, $body, $from)) { 
	    header("Location: thankyou.html");
	} else { 
	    echo '<p>Something went wrong, go back and try again!</p>'; 
	} 
?>