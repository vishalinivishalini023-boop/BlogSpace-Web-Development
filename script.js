function showMessage() {
    alert("Welcome to BlogSpace!");
}

function login() {
    alert("Login Successful!");
}

function register() {
    alert("Registration Successful!");
}

function createBlog() {

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title == "" || content == "") {
        alert("Please enter all details");
    }
    else {
        let blog = document.createElement("div");

        blog.innerHTML = "<h3>" + title + "</h3><p>" + content + "</p>";

        document.getElementById("blogs").appendChild(blog);

        alert("Blog Published Successfully!");
    }
}