document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("wrkPopup");
    const closeBtn = document.getElementById("closeWork");
    const workBtn = document.getElementById("workBtn");

    // opens popup
    workBtn.addEventListener("click", function(event) {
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