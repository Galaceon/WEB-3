const heroeDiv = document.querySelectorAll('.heroeDiv');
const heroeImg = document.querySelectorAll('.heroeImg img');
const heroeName = document.querySelectorAll('.heroeName');

heroeDiv.forEach((element, index) => {
    element.addEventListener('mouseover', () => {
        heroeImg[index].classList.add('imgBigger');
        heroeName[index].classList.add('heroeNameColor');
    });

    element.addEventListener('mouseout', () => {
        heroeImg[index].classList.remove('imgBigger');
        heroeName[index].classList.remove('heroeNameColor');
    });
});