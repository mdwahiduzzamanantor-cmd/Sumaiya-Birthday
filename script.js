
// Current page number
let currentPage = 1;

// Total number of pages
const totalPages = 6;


// Function to go to the next page
function nextPage() {

    // Get current page
    const oldPage = document.getElementById("page" + currentPage);

    // Hide current page
    oldPage.classList.remove("active");

    // Increase page number
    currentPage++;

    // Check if all pages are completed
    if (currentPage > totalPages) {
        currentPage = 1;
    }

    // Get next page
    const newPage = document.getElementById("page" + currentPage);

    // Show next page
    newPage.classList.add("active");

}
