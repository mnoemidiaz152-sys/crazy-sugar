import espresso from '../assets/espresso.jpg'
import torta from '../assets/torta.jpg'

export const posts = [
    {
        slug: 'café-espresso',
        title: 'Café Espresso: intenso y fuerte',
        category: 'Cafetería',
        date: '28 jun 2026',
        excerpt: 'Nuestra base de siempre: un espresso cargado, ideal para arrancar el día',
        image: espresso,
        content: [
            'El Café Espresso es el corazón de nuestra carta. Lo preparamos con granos de tueste medio, buscando un equilibrio entre intensidad y dulzura natural.',
            'Es la base de casi todas nuestras bebidas: desde un cortado simple hasta nuestros lattes con sabores especiales.',
        ],
    },
    {
       slug: 'torta-de-chocolate',
        title: 'Torta de Chocolate: ultra dulce',
        category: 'Postres',
        date: '28 jun 2026',
        excerpt: 'El postre favorito de la casa, con varias capasa de chocolate intenso',
        image: torta,
        content: [ 
            'Nuestra Torta de Chocolate es el postre más pedido. Combina bizcochuelo humedo con un ganache de chocolate semiamargo.',
            'La preparamos todos los días de forma artesanal, en pequeñas tandas, para que siempre llegue fresca a la mesa.',
        ],
    },
]