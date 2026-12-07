function showMenu(menuId, selectedButton) {

    // Hide both menus
    document.getElementById("main-menu").hidden = true;
    document.getElementById("breakfast-menu").hidden = true;

    // Display the selected menu
    document.getElementById(menuId).hidden = false;

    // Remove active styling from both buttons
    document.querySelectorAll(".menu-tab").forEach(function(button) {
        button.classList.remove("active");
    });

    // Make the selected button active
    selectedButton.classList.add("active");

}