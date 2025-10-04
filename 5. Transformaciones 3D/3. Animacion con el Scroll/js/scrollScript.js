const h2Anim1 = basicScroll.create({
	elem: document.querySelector('.main1'),
	from: 'top-middle',
	to: 'bottom-bottom',
	props: {
        '--main1Pos': {
            from: '70px',
            to: '0px'
        },

        '--main1Opa': {
            from: 0,
            to: 1
        }
	}
})

const h2Anim2 = basicScroll.create({
	elem: document.querySelector('.main2'),
	from: 'top-middle',
	to: 'bottom-bottom',
    timing: 'backIn',
	props: {
        '--main2Pos': {
            from: '70px',
            to: '0px'
        },

        '--main2Opa': {
            from: 0,
            to: 1
        }
	}
})

const pAnim1 = basicScroll.create({
	elem: document.querySelector('.main1'),
	from: 'top-middle',
	to: 'top-top',
	props: {
        '--pTranslate1': {
            from: '70px',
            to: '0px'
        },

        '--pOpa1': {
            from: 0,
            to: 1
        }
	}
})

const pAnim2 = basicScroll.create({
	elem: document.querySelector('.main2'),
	from: 'top-middle',
	to: 'top-top',
	props: {
        '--pTranslate2': {
            from: '70px',
            to: '0px'
        },

        '--pOpa2': {
            from: 0,
            to: 1
        }
	}
});

const h2TextAnim = basicScroll.create({
	elem: document.querySelector('.competitiveDiv'),
	from: 'top-bottom',
	to: 'top-middle',
	props: {
        '--h2TextAnimPos': {
            from: '200px',
            to: '0px',
            timing: 'sineIn'
        },

        '--h2TextAnimOpa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})

const dashImg = basicScroll.create({
    elem: document.querySelector('.dashImage'),
    from: 'top-bottom',
    to: 'bottom-top',
    props: {
        '--dashImgPos': {
            from: 0,
            to: '-30%'
        }
    }
})

const heroeTitle1 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'top-bottom',
	to: 'top-middle',
	props: {
        '--heroePos1': {
            from: '200px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroeOpa1': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})

const heroeTitle2 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'top-bottom',
	to: 'top-top',
	props: {
        '--heroePos2': {
            from: '-200px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroeOpa2': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})

const heroe1 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'top-top',
	props: {
        '--heroe1Pos': {
            from: '200px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe1Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe2 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'top-top',
	props: {
        '--heroe2Pos': {
            from: '300px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe2Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe3 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'top-top',
	props: {
        '--heroe3Pos': {
            from: '400px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe3Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe4 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'top-top',
	props: {
        '--heroe4Pos': {
            from: '500px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe4Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe5 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'bottom-top',
	props: {
        '--heroe5Pos': {
            from: '200px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe5Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe6 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'bottom-top',
	props: {
        '--heroe6Pos': {
            from: '300px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe6Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe7 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'bottom-top',
	props: {
        '--heroe7Pos': {
            from: '400px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe7Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})
const heroe8 = basicScroll.create({
	elem: document.querySelector('.heroeTitle'),
	from: 'bottom-bottom',
	to: 'bottom-top',
	props: {
        '--heroe8Pos': {
            from: '500px',
            to: '0px',
            timing: 'sineIn'
        },

        '--heroe8Opa': {
            from: 0,
            to: 1,
            timing: 'sineIn'
        }
	}
})





h2Anim1.start();
h2Anim2.start();
pAnim1.start();
pAnim2.start();
h2TextAnim.start();
dashImg.start();
heroeTitle1.start();
heroeTitle2.start();

heroe1.start();
heroe2.start();
heroe3.start();
heroe4.start();
heroe5.start();
heroe6.start();
heroe7.start();
heroe8.start();