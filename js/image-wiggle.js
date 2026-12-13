//IMAGE WIGGLE
const profileImages = document.querySelectorAll('.image-wiggle img');
profileImages.forEach(function(image) {
    image.addEventListener('click', function() {

        // RESTART
        image.classList.remove('wiggle');

        //RESET
        void image.offsetWidth;

        //PLAY
        image.classList.add('wiggle');
    });
});