let count = 0;

function buyProduct(product) {
    count++;
    document.getElementById("cartCount").innerText = count;
    alert(product + " added to cart");
}

function validateForm() {
    let name = document.forms["myForm"]["name"].value;
    let email = document.forms["myForm"]["email"].value;
    let message = document.forms["myForm"]["message"].value;

    if (name === "") {
        alert("Name is required");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter valid email");
        return false;
    }

    if (message === "") {
        alert("Message cannot be empty");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}