
function validatePage() 
{
    let year = document.getElementById("year").value;
    let sem = document.getElementById("sem").value.toLowerCase();

    if (year === "2025-2026" && sem === "Odd Sem") 
    {
        window.location.href = "../htmlfiles/StudentAttendence.html";
    } else if (year === "2025-2026" && sem === "Even sem")
    {
        alert("No page found");
    }
    
    
    
    
}