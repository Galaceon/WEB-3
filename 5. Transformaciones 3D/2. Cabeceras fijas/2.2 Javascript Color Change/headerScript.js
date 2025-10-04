function navegationScroll() {
    const navElement = document.querySelector('.header');
    let navHeight = navElement.clientHeight;
    let referenceElement = document.querySelector('.mainScroll');

    function currentPosition() {
        
        const positionY = referenceElement.getBoundingClientRect().top;
        if (positionY - navHeight < 0) {
            navElement.classList.add('scroll');
        }else {
            navElement.classList.remove('scroll')
        }
        console.log(navHeight)
        console.log(positionY)
        console.log(navHeight - positionY)
    }

    window.addEventListener('scroll', currentPosition);
}

navegationScroll();