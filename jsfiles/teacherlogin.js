function login() 
{
    
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
    const message = document.getElementById('message');

    if (username === "deepak" && password === "12345") 
    {
        window.location.href = "../htmlfiles/teacherhome.html";
    } 
    else 
    {
        message.textContent = "Invalid username or password.";
        message.style.color = "red";
    }
}