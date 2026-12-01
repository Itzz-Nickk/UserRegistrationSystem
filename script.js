var emailPattern = /^[^@\s]+@[^@\s]+\.(com|ca)$/i;
var phonePattern = /^\d{3}-\d{3}-\d{4}$/;
var passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

$(document).ready(function () {

    // Validation functions
    function validateEmail(email) {
        return emailPattern.test(email);
    }

    function validatePhone(phone) {
        return phonePattern.test(phone);
    }

    function validatePassword(password) {
        return passwordPattern.test(password);
    }

    // Email validation
    $("#email").keyup(function () {
        if (validateEmail($(this).val())) {
            $("#message").text("Valid Email").removeClass("red").addClass("green").show();
        } else {
            $("#message").text("Invalid Email").removeClass("green").addClass("red").show();
        }
    });

    // Phone validation
    $("#phone").keyup(function () {
        if (validatePhone($(this).val())) {
            $("#message").text("Valid Phone Number").removeClass("red").addClass("green").show();
        } else {
            $("#message").text("Invalid Phone Number").removeClass("green").addClass("red").show();
        }
    });

    // Password validation
    $("#password").keyup(function () {
        if (validatePassword($(this).val())) {
            $("#message").text("Strong Password").removeClass("red").addClass("green").show();
        } else {
            $("#message").text("Weak Password").removeClass("green").addClass("red").show();
        }
    });

    // AJAX form submission
    $("#registerForm").submit(function (event) {
        event.preventDefault();

        let fullname = $("#fullname").val();
        let email = $("#email").val();
        let phone = $("#phone").val();
        let username = $("#username").val();
        let password = $("#password").val();

        if (!validateEmail(email)) {
            $("#message").text("Invalid Email").removeClass("green").addClass("red").show();
            return;
        }

        if (!validatePhone(phone)) {
            $("#message").text("Invalid Phone Number").removeClass("green").addClass("red").show();
            return;
        }

        if (!validatePassword(password)) {
            $("#message").text("Weak Password").removeClass("green").addClass("red").show();
            return;
        }

        let data = {
            fullname: fullname,
            email: email,
            phone: phone,
            username: username,
            password: password
        };

        $.post("submit.php", data, function (resp) {
            $("#message").text("Registration Successful").removeClass("red").addClass("green").show();
        }).fail(function () {
            $("#message").text("Registration Failed").removeClass("green").addClass("red").show();
        });
    });

    // Load JSON users
    function loadUsers() {
        $.ajax({
            url: "users.json",
            dataType: "json",
            success: function (data) {
                $("#results").empty();
                data.forEach(function (user) {
                    $("#results").append($("<div>").text(user.name + " - " + user.email));
                });
                $("#status").text("Data loaded successfully");
            },
            error: function () {
                $("#status").text("Error loading data");
            }
        });
    }

    loadUsers();

    // Dynamic search
    $("#search").keyup(function () {
        let input = $(this).val();
        let regex;
        try {
            regex = new RegExp(input, "i");
        } catch (error) {
            $("#status").text("Invalid search pattern");
            return;
        }
        $.getJSON("users.json", function (data) {
            $("#results").empty();
            data.forEach(function (user) {
                if (regex.test(user.name)) {
                    $("#results").append($("<div>").text(user.name + " - " + user.email));
                }
            });
            $("#status").text("Data loaded successfully");
        }).fail(function () {
            $("#status").text("Error loading data");
        });
    });
});