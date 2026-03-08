let toggle = document.querySelector('.toggle'),
    menu = document.querySelector('.meun'),
    close = document.querySelector('.close'),
    links = document.querySelector('.links'),
    notIcon = document.querySelector('.cart-icon .not-icon'),
    product = document.querySelector('.product'),
    lightbox = document.getElementById('lightbox'),
    lightboxImg = document.getElementById('lightbox-img'),
    thumbnailContainer = document.getElementById('thumbnail-container'),
    prevBtn = document.getElementById('prev-btn'),
    nextBtn = document.getElementById('next-btn'),
    images = document.querySelectorAll('.thumbnails span'),
    index = 0,
    imagsInsideThum = null,
    closeIcon = document.querySelector('#lightbox .close-icon'),
    productnext = lightbox.querySelector('#next-btn'),
    productprev = lightbox.querySelector('#prev-btn'),
    minus = document.querySelector('.minus'),
    plus = document.querySelector('.plus'),
    number = document.querySelector('.number'),
    btn = document.querySelector('.controls .btn'),
    numberInCart = document.querySelector('.cart-icon .number-cart'),
    notBody = document.querySelector('.notifications .body'),
    notContent = document.querySelector('.notifications .content'),
    priceOne = document.querySelector('.price .one'),
    priceTwo = document.querySelector('.price .two'),
    deleteIcon = document.querySelector('.notifications .delete'),
    producPrice = document.querySelector('.discount span:first-of-type');

toggle.addEventListener('click', () => {
    menu.classList.add('active');
    document.body.classList.add('active');
});

close.addEventListener('click', () => {
    menu.classList.remove('active');
    if (document.body.classList.contains('active')) {
        document.body.classList.remove('active');
    }
});

document.addEventListener('click', (event) => {
    if (!links.contains(event.target) && !product.contains(event.target) && !lightbox.contains(event.target)) {
        menu.classList.remove('active');
        if (document.body.classList.contains('active')) {
            document.body.classList.remove('active');
        }
    }
});

notIcon.addEventListener('click', () => {
    notIcon.classList.toggle('active');
});
closeIcon.addEventListener('click', () => {
    thumbnailContainer.innerHTML = '';
    lightbox.style.display = 'none';
    productnext.style.display = 'flex';
    productprev.style.display = 'flex';
    document.body.classList.remove('active');
})
product.addEventListener('click', () => {
    for (let i = 0; i < images.length; i++) {
        thumbnailContainer.innerHTML += `<img src="${images[i].lastChild.src}" alt="thumbnail">`;
    }
    imagsInsideThum = document.querySelectorAll('#thumbnail-container img')
    index = Array.from(images).findIndex(image => image.classList.contains('active'));
    imagsInsideThum[index].classList.add('active');
    imagsInsideThum.forEach((image, index) => {

        image.addEventListener('click', () => {
            imagsInsideThum.forEach((image) => {
                image.classList.remove('active');
            })
            image.classList.add('active');
            images.forEach((im) => {
                im.classList.remove('active');
            })
            images[index].classList.add('active');
            product.src = `images/image-product-${index + 1}.jpg`;
            imagsInsideThum[index].classList.add('active');
            lightboxImg.src = product.src;
        })
    })
    document.body.classList.add('active');
    lightbox.style.display = 'flex';
    productnext.style.display = 'flex';
    productprev.style.display = 'flex';

    lightboxImg.src = product.src;
    thumbnailContainer.style.display = 'flex';
    productprev.addEventListener('click', () => {
        console.log("index", index)
        prevS();
        imagsInsideThum.forEach((image) => {
            image.classList.remove('active');
        })
        imagsInsideThum[index].classList.add('active');
    });
    productnext.addEventListener('click', () => {
        console.log("index", index)
        GoNext();
        imagsInsideThum.forEach((image) => {
            image.classList.remove('active');
        })

        imagsInsideThum[index].classList.add('active');
    });



})


images.forEach((image, index) => {
    image.addEventListener('click', () => {
        images.forEach((image) => {
            image.classList.remove('active');
        })
        if (imagsInsideThum !== null) {
            imagsInsideThum.forEach((image) => {
                image.classList.remove('active');
            })
        }
        image.classList.add('active');
        product.src = `images/image-product-${index + 1}.jpg`;
        if (imagsInsideThum !== null) {
            imagsInsideThum[index].classList.add('active');
        }
        lightboxImg.src = product.src;
    })
})

prevBtn.addEventListener('click', () => {
    prevS();
});

function prevS() {
    console.log(index)
    index = index === 0 ? 3 : index - 1;
    product.src = `images/image-product-${index + 1}.jpg`;
    lightboxImg.src = product.src;
    images.forEach((image) => {
        image.classList.remove('active');
    })
    images[index].classList.add('active');


}

nextBtn.addEventListener('click', () => {
    GoNext();
});

function GoNext() {
    console.log("index", index)
    index = index === 3 ? 0 : index + 1;
    product.src = `images/image-product-${index + 1}.jpg`;
    lightboxImg.src = product.src;
    images.forEach((image) => {
        image.classList.remove('active');
    })
    images[index].classList.add('active');


}
minus.addEventListener('click', () => {
    if (Number(number.textContent) > 0) {
        number.textContent = Number(number.textContent) - 1;
    }
})
plus.addEventListener('click', () => {
    number.textContent = Number(number.textContent) + 1;
})
btn.addEventListener('click', () => {
    if (number.textContent == 0) {
        numberInCart.style.display = 'none';
        notContent.style.display = 'none';
        notBody.style.display = 'flex';
    } else {
        console.log(number.textContent)
        numberInCart.textContent = number.textContent;
        numberInCart.style.display = 'flex';
        notBody.style.display = 'none';
        notContent.style.display = 'flex';
        priceOne.textContent = `${producPrice.textContent} × ${number.textContent} `;
        priceTwo.textContent = `${(parseInt(producPrice.textContent.slice(1, -1)) * parseInt(number.textContent)).toFixed(2)} $`;
    }

})

deleteIcon.addEventListener('click', () => {
    numberInCart.style.display = 'none';
    notContent.style.display = 'none';
    notBody.style.display = 'flex';
    number.textContent = 0;
})