document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("eduPopup");
    const closeBtn = document.getElementById("closeEdu");
    const eduBtn = document.getElementById("eduBtn");

    // opens popup
    eduBtn.addEventListener("click", function(event) {
        event.preventDefault();
        popup.style.display = "flex";
    }) ;

    // closes popup
    closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
    });

    //clicking outside window closes it
    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            popup.style.display = "none";
        }
    });
});