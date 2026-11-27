window.addEventListener("load", function () {

    imageMapResize();

    const image = document.getElementById("kit-image");

    const areas = document.querySelectorAll(
        'map[name="kayamidad-kit"] area'
    );

    areas.forEach(area => {

        area.addEventListener("mouseenter", function () {
            image.classList.add("hovering");
        });

        area.addEventListener("mouseleave", function () {
            image.classList.remove("hovering");
        });

    });

});
