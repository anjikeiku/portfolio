const colors = ["red", "blue", "green", "black"];
const states = ["closed", "half", "open"];

const preloadedImages = {};

async function preloadTrashbins() {

    const promises = [];

    colors.forEach(color => {
        states.forEach(state => {

            const path = `../images/trashbin-${color}-${state}.png`;
            const img = new Image();

            img.src = path;

            preloadedImages[`${color}-${state}`] = img;

            promises.push(
                img.decode().catch(error => {
                    console.warn(`Could not decode ${path}`, error);
                })
            );

        });
    });

    await Promise.all(promises);

    console.log("trashbin sprites loaded.");
}

async function initializeTrashbins() {

    await preloadTrashbins();

    colors.forEach(color => {

        const trashbin = document.getElementById(`trashbin-${color}`);

        const openingFrames = [
            preloadedImages[`${color}-half`],
            preloadedImages[`${color}-open`]
        ];

        const closingFrames = [
            preloadedImages[`${color}-half`],
            preloadedImages[`${color}-closed`]
        ];

        let animationTimer;

        function playAnimation(frames, onComplete) {

            clearTimeout(animationTimer);

            let frame = 0;

            function nextFrame() {

                trashbin.src = frames[frame].src;
                frame++;

                if (frame < frames.length) {
                    animationTimer = setTimeout(nextFrame, 100);
                } else {
                    animationTimer = null;
                    onComplete();
                }
            }

            nextFrame();
        }

        // MOUSE ENTER
        trashbin.addEventListener("mouseenter", () => {

            playAnimation(openingFrames, () => {
                trashbin.src = preloadedImages[`${color}-open`].src;
            });

        });

        // MOUSE LEAVE
        trashbin.addEventListener("mouseleave", () => {

            playAnimation(closingFrames, () => {
                trashbin.src = preloadedImages[`${color}-closed`].src;
            });

        });

    });
}

initializeTrashbins();