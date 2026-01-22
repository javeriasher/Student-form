 function validateForm() {
      let mobile = document.getElementById("mobile").value;
      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;

      // Mobile validation
      if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return false;
      }

      // Password validation
      if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
      }

      // Email validation
      if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return false;
      }

      alert("Registration Successful!");
      return true;
    }