/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav && window.bootstrap) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', (event) => {
            if (
                window.getComputedStyle(navbarToggler).display !== 'none' &&
                !event.target.classList.contains('dropdown-toggle')
            ) {
                navbarToggler.click();
            }
        });
    });
    


});

document.addEventListener('DOMContentLoaded', (event) => {
    // Past Activities Button Click Event
    const pastActivitiesBtn = document.querySelector('#pastActivitiesBtn');
    const pastActivities = document.querySelector('#pastActivities');

    pastActivitiesBtn?.addEventListener('click', function () {
        pastActivities.classList.toggle('d-none');
    });
});

// Dark Mode Toggle
// document.addEventListener('DOMContentLoaded', () => {
//     const themeToggle = document.getElementById('theme-toggle');
//     const themeIcon = document.getElementById('theme-icon');

//     // Toggle dark mode on the body and change icon
//     themeToggle.addEventListener('click', () => {
//         document.body.classList.toggle('dark-mode');
        
//         // Check if dark mode is active and switch the icon
//         if (document.body.classList.contains('dark-mode')) {
//             // themeIcon.classList.remove('fa-sun');
//             // themeIcon.classList.add('fa-moon');
//             themeIcon.classList.toggle('fa-moon')
//         } else {
//             // themeIcon.classList.remove('fa-moon');
//             // themeIcon.classList.add('fa-sun');
//             themeIcon.classList.toggle('fa-sun')
//         }
//     });
// });

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    if (!themeToggle || !themeIcon) return;
    const updateThemeIcon = () => {
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        }
    };

    // Load the saved theme preference from localStorage
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
    updateThemeIcon(); // Ensure icon matches the loaded theme

    // Toggle dark mode and update preferences
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        updateThemeIcon(); // Update icon after toggling the theme
        
    });
});





function filterProjects(type) {
    const projects = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update button states
    buttons.forEach(button => {
        if (button.textContent.trim().toLowerCase() === type) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    // Filter projects based on type
    if (type === 'all') {
        projects.forEach(project => {
            project.style.display = 'block';
        });
    } else {
        projects.forEach(project => {
            if (project.getAttribute('data-type') === type) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    }
}


// Initialize and setup event listeners on buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => filterProjects(button.textContent.trim().toLowerCase()));
    });
    filterProjects('all'); // Show all by default
});

  



// Open project images
document.addEventListener('DOMContentLoaded', function () {
    const projectImages = document.querySelectorAll('.project-image');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const imageModalLabel = document.getElementById('imageModalLabel');

    projectImages.forEach(image => {
        // Set up the modal functionality
        image.addEventListener('click', function () {
            modalImage.src = image.src; // Set the image in the modal
            imageModalLabel.textContent = image.alt; // Set the modal title
            modalCaption.textContent = image.getAttribute('data-caption'); // Set the caption
            const imageModal = new bootstrap.Modal(document.getElementById('imageModal'));
            imageModal.show(); // Show the modal
        });

        // Dynamically add captions to the HTML
        const caption = image.getAttribute('data-caption');
        const captionElement = document.createElement('p'); // Create a new <p> element
        captionElement.className = 'image-caption'; // Add a class for styling
        captionElement.textContent = caption; // Set the caption text
        image.insertAdjacentElement('afterend', captionElement); // Insert <p> after the image
    });
});


