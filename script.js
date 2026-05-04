document.addEventListener("DOMContentLoaded", function () { // Runs code after full page loads

    ```
    const links = document.querySelectorAll("nav ul li a"); // Selects all navigation links
    
    links.forEach(link => { // Loops through each link one by one
    
        link.addEventListener("click", function (e) { // Adds click event to each link
    
            e.preventDefault(); // Stops default jump behavior
    
            const targetId = this.getAttribute("href"); // Gets section ID from link
    
            const targetSection = document.querySelector(targetId); // Finds the section in page
    
            targetSection.scrollIntoView({ // Scrolls smoothly to section
                behavior: "smooth" // Enables smooth animation
            });
    
        }); // Ends click event function
    
    }); // Ends loop
    ```
    
    }); // Ends DOMContentLoaded event
    