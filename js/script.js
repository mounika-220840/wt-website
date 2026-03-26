$(document).ready(function(){

    // Show alert on button click
    $("button").click(function(){
        console.log("Button clicked");
    });

    // Show modal dynamically
    $("#openModal").click(function(){
        $("#projectModal").modal("show");
    });

    // Hover effect
    $(".card").hover(function(){
        $(this).toggleClass("shadow-lg");
    });

});