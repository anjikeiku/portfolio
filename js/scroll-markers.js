window.addEventListener("load", function () {

    const opening = document.getElementById("opening");
    const landing = document.querySelector(".home-video-container");

    let snapped = false;

    window.addEventListener("wheel", function (event) {

        if (event.deltaY > 0 && !snapped) {

            const landingBottom = landing.getBoundingClientRect().bottom;

            if (landingBottom <= window.innerHeight + 5) {
                snapped = true;

                opening.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        }

    }, { passive: true });

});