
const shopBtn = document.querySelector('.dropdown-trigger');
const megaMenu = document.getElementById('megaMenu');


shopBtn.addEventListener('mouseenter', () => {
    megaMenu.classList.add('show');
});

shopBtn.addEventListener('mouseleave', () => {
    
    setTimeout(() => {
        if (!megaMenu.matches(':hover')) {
            megaMenu.classList.remove('show');
        }
    }, 100);
});


megaMenu.addEventListener('mouseenter', () => {
    megaMenu.classList.add('show');
});

megaMenu.addEventListener('mouseleave', () => {
    megaMenu.classList.remove('show');
});


const products = [

  {
    id: 1,
    image: "https://bombaysweets.in/cdn/shop/files/gulab-jamun.png?v=1697457593&width=360",
    name: "Dry Gulab Jamun",
    price: 135
  },

  {
    id: 2,
    image: "https://bombaysweets.in/cdn/shop/products/Chandrakala3_kesar_badam_12eb7eab-6c83-47a8-bfe3-555bce5fdb90.png?v=1666083819&width=360",
    name: "Kesar Badam Chandrakala",
    price: 180
  },

  {
    id: 3,
    image: "https://bombaysweets.in/cdn/shop/products/Chandrakala-reg.png?v=1666087446&width=360",
    name: "Chandrakala",
    price: 170
  }

];



