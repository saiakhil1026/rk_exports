import chilliTeja from '@/assets/chilli-teja.jpg';
import chilliKashmiri from '@/assets/chilli-kashmiri.jpg';
import chilliByadgi from '@/assets/chilli-byadgi.jpg';
import chilliSannam from '@/assets/chilli-sannam.jpg';

export interface Product {
    id: number;
    name: string;
    origin: string;
    image: string;
    description: string;
    price: string;
    moq: string;
    kannadaName?: string;
    specs: {
        shu: string;
        asta: string;
        moisture: string;
        length: string;
    };
    details: {
        variety: string;
        dryingProcess: string;
        crop: string;
        astaColorValue: string;
        packagingType: string;
        countryOfOrigin: string;
        size: string;
        pungency: string;
        cultivationType: string;
        color: string;
        usage: string;
        businessType: string;
    };
    heatLevel: number;
    badge?: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: 'Teja S17',
        origin: 'Guntur, Andhra Pradesh',
        image: chilliTeja,
        description: 'The hottest variety with exceptional pungency, ideal for hot sauces and industrial applications.',
        price: '145.00',
        moq: '13 Ton',
        specs: {
            shu: '75,000 - 100,000',
            asta: '40 - 60',
            moisture: '≤ 12%',
            length: '5-9 cm',
        },
        details: {
            variety: 'Teja S17',
            dryingProcess: 'Sun Dried',
            crop: 'Current Year - 2025',
            astaColorValue: '55 - 70',
            packagingType: 'PP Bag',
            countryOfOrigin: 'India',
            size: '8 - 10 cm',
            pungency: '65,000 - 80,000 SHU',
            cultivationType: 'Organic',
            color: 'Red',
            usage: 'Cooking',
            businessType: 'Exporter, Supplier, Trader',
        },
        heatLevel: 5,
        badge: 'Most Popular',
    },
    {
        id: 2,
        name: 'Kashmiri',
        origin: 'Kashmir Valley',
        image: chilliKashmiri,
        description: 'Prized for its deep red color and mild heat, perfect for tandoori dishes and curry powders.',
        price: '280.00',
        moq: '5 Ton',
        specs: {
            shu: '1,000 - 2,000',
            asta: '180 - 220',
            moisture: '≤ 10%',
            length: '8-12 cm',
        },
        details: {
            variety: 'Kashmiri',
            dryingProcess: 'Sun Dried',
            crop: 'Current Year - 2025',
            astaColorValue: '180 - 220',
            packagingType: 'Jute Bag / PP Bag',
            countryOfOrigin: 'India',
            size: '8 - 12 cm',
            pungency: '1,000 - 2,000 SHU',
            cultivationType: 'Natural',
            color: 'Deep Red',
            usage: 'Culinary, Coloring Agent',
            businessType: 'Exporter, Supplier',
        },
        heatLevel: 1,
        badge: 'Best Color',
    },
    {
        id: 3,
        name: 'Byadgi',
        origin: 'Karnataka',
        image: chilliByadgi,
        description: 'Known for its wrinkled skin and intense color, a staple in South Indian cuisine.',
        price: '220.00',
        moq: '8 Ton',
        specs: {
            shu: '8,000 - 15,000',
            asta: '120 - 160',
            moisture: '≤ 11%',
            length: '10-15 cm',
        },
        details: {
            variety: 'Byadgi',
            dryingProcess: 'Sun Dried',
            crop: 'Current Year - 2025',
            astaColorValue: '120 - 160',
            packagingType: 'PP Bag',
            countryOfOrigin: 'India',
            size: '10 - 15 cm',
            pungency: '8,000 - 15,000 SHU',
            cultivationType: 'Traditional',
            color: 'Dark Red',
            usage: 'Sambar, Masala Powders',
            businessType: 'Exporter, Wholesaler',
        },
        heatLevel: 2,
        badge: 'Premium Grade',
    },
    {
        id: 4,
        name: 'Sannam S4',
        origin: 'Guntur, Andhra Pradesh',
        image: chilliSannam,
        description: 'Versatile variety with balanced heat and color, widely used in spice blends worldwide.',
        price: '130.00',
        moq: '14 Ton',
        specs: {
            shu: '35,000 - 50,000',
            asta: '70 - 100',
            moisture: '≤ 12%',
            length: '6-9 cm',
        },
        details: {
            variety: 'Sannam S4',
            dryingProcess: 'Sun Dried',
            crop: 'Current Year - 2025',
            astaColorValue: '70 - 100',
            packagingType: 'PP Bag',
            countryOfOrigin: 'India',
            size: '6 - 9 cm',
            pungency: '35,000 - 50,000 SHU',
            cultivationType: 'Conventional',
            color: 'Red',
            usage: 'Curries, Pickles',
            businessType: 'Exporter, Supplier',
        },
        heatLevel: 4,
        badge: 'Best Value',
    },
];
