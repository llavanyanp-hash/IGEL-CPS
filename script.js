
document.addEventListener("DOMContentLoaded", function() {
    console.log("Website Loaded Successfully");
});

$(document).ready(function() {

    $("nav a").hover(
        function() {
            $(this).css("color", "#18a999");
        },
        function() {
            $(this).css("color", "white");
        }
    );

    $(".hero-content h4").click(function() {
        alert("Welcome to My Portfolio Website!");
    });

});
