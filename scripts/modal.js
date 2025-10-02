// modal.js

// Function to open the modal and set content
function openModal(name, image, price, description, brand, year) {
    document.getElementById("modalTitle").textContent = name;
    document.getElementById("modalImage").src = image;
    document.getElementById("modalBrand").textContent = "Brand: " + brand;
    document.getElementById("modalYear").textContent = "Year: " + year;
    document.getElementById("modalPrice").textContent = "₱" + parseInt(price).toLocaleString();
    document.getElementById("modalDescription").textContent = description;

    document.getElementById("watchModal").style.display = "block";
}

// Function to close modal
function closeModal() {
    document.getElementById("watchModal").style.display = "none";
}

// Close modal when clicking outside content
window.onclick = function(event) {
    const modal = document.getElementById("watchModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
