document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("skllPopup");
    const closeBtn = document.getElementById("closeSkills");
    const skillsBtn = document.getElementById("skillsBtn");

    // opens popup
    skillsBtn.addEventListener("click", function(event) {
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