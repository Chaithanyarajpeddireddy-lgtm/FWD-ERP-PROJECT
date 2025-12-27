function login() {
    
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
    const message = document.getElementById('message');

    if (username === "dinesh" && password === "2500030271") 
    {
        window.location.href = "../htmlfiles/parenthome.html";
    } 
    else if(username ==="poojith" && password ==="2500032157")
    {
        window.location.href = "../htmlfiles/parenthome.html";
    }
     else if(username ==="chaitanya" && password ==="2500030104")
    {
        window.location.href = "../htmlfiles/parenthome.html";
    }
     else if(username ==="srishanth" && password ==="2500030135")
    {
        window.location.href = "../htmlfiles/parenthome.html";
    }
     else if(username ==="poojith" && password ==="2500032157")
    {
        window.location.href = "../htmlfiles/parenthome.html";
    }
     else if(username ==="assem" && password ==="2500031496")
    {
         window.location.href = "../htmlfiles/parenthome.html";
    }
     else if(username ==="hithesh" && password ==="2500030138")
    {
        window.location.href = "../htmlfiles/parenthome.html";
    }
    else 
    {
        message.textContent = "Invalid username or password.";
        message.style.color = "red";
    }
}