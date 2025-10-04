function navegationScroll() {
    const navElement = document.querySelector('.header');
    let navHeight = navElement.clientHeight;
    let referenceElement = document.querySelector('.mainScroll');

    function currentPosition() {
        console.log("hola")
        const positionY = referenceElement.getBoundingClientRect().top;
        if (positionY - navHeight < 0) {
            navElement.classList.add('scroll');
        }else {
            navElement.classList.remove('scroll')
        }
    }

    window.addEventListener('scroll', currentPosition);
}

navegationScroll();