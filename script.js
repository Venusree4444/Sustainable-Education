// JavaScript for personalized_education.html

document.addEventListener('DOMContentLoaded', function() {
    // --- Search Bar Functionality ---
    const searchInput = document.querySelector('.search-bar input[type="text"]');
    const searchButton = document.querySelector('.search-bar button');

    searchButton.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm !== "") {
            alert(`Searching for: ${searchTerm}`); // Replace with your actual search logic
        } else {
            alert("Please enter a search term.");
        }
    });

    searchInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            searchButton.click();  // Trigger the search button click
        }
    });

    // --- Settings Button Functionality ---
    const settingsButton = document.querySelector('.settings button');

    settingsButton.addEventListener('click', function() {
        alert("Settings panel will be implemented here."); // Replace with your settings panel logic
    });

    // --- Club Buttons Functionality ---
    const clubButtons = document.querySelectorAll('.club-buttons button');

    clubButtons.forEach(button => {
        button.addEventListener('click', function() {
            const clubName = this.textContent;
            alert(`You clicked on: ${clubName}`); // Replace with navigation or club info logic
        });
    });

    // --- Program Course Buttons Functionality ---
    const courseButtons = document.querySelectorAll('.programs-section .round-button');

    courseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseType = this.textContent;
            alert(`You clicked on: ${courseType} courses.`); // Replace with course filtering logic
        });
    });

     // --- Innovations Buttons Functionality ---
     const innovationButtons = document.querySelectorAll('.innovations-section .innovation-button');

     innovationButtons.forEach(button => {
         button.addEventListener('click', function() {
             const innovationArea = this.textContent;
             alert(`Exploring: ${innovationArea}`); // Replace with specific area exploration
         });
     });

    // --- Upcoming Events Placeholder Functionality (Replace with actual events) ---
    const upcomingEventsSection = document.querySelector('.upcoming-events-section');
    // Placeholder content - replace with dynamic content from an API or data source
    upcomingEventsSection.innerHTML = `
        <h2>Upcoming Events</h2>
        <ul>
            <li>Event 1: Sustainable Education Conference - March 25, 2025</li>
            <li>Event 2: Innovation Workshop - April 10, 2025</li>
            <li>Event 3: Research Symposium - May 5, 2025</li>
        </ul>
    `;

});
