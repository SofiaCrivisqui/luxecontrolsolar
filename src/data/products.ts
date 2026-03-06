export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  specs: {
    medidas: string;
    soportes: string[];
    telas: string[];
  };
}

export interface Category {
  id: string;
  title: string;
  description: string;
  products: Product[];
}

export const categories: Category[] = [
  {
    id: "toldos-verticales",
    title: "Toldos Verticales",
    description: "Sistemas diseñados para el cerramiento de galerías y balcones, brindando protección climática y privacidad.",
    products: [
      {
        id: "nimbus",
        name: "Toldo Nimbus",
        description: "Sistema de recogida vertical de alta performance indicado para cubrir grandes superficies vidriadas. Su diseño robusto permite cubrir áreas de hasta 25 m² con una estética impecable.",
        image: "/img/nimbus.jpg",
        specs: {
          medidas: "Áreas hasta 25 m² | Cajón de 115 mm",
          soportes: ["Black", "White"],
          telas: [
            "Soltis 96 - Black", "Soltis 96 - White", "Soltis 96 - Grey",
            "Screen Outdoor - Black/Brown", "Screen Outdoor - White", "Screen Outdoor - Grey",
            "Acrílica Advance - Black", "Acrílica Advance - Beige", "Acrílica Advance - White", "Acrílica Advance - Grey"
          ]
        }
      },
      {
        id: "solaris",
        name: "Toldo Solaris",
        description: "Sistema de brazo abatible (store) práctico y sencillo. La solución ideal para balcones y barandas que permite un efecto cortina total.",
        image: "https://picsum.photos/seed/solaris/800/600",
        specs: {
          medidas: "Ancho hasta 5.00m | Brazos de 0.50m a 1.20m",
          soportes: ["Black", "White"],
          telas: [
            "Soltis 96 - Black", "Soltis 96 - White", "Soltis 96 - Grey",
            "Screen Outdoor - Black/Brown", "Screen Outdoor - White", "Screen Outdoor - Grey",
            "Acrílica Advance - Black", "Acrílica Advance - Beige", "Acrílica Advance - White", "Acrílica Advance - Grey"
          ]
        }
      }
    ]
  },
  {
    id: "toldos-proyectantes",
    title: "Toldos Proyectantes",
    description: "Brazos invisibles que permiten disfrutar del exterior sin obstáculos visuales.",
    products: [
      {
        id: "smart",
        name: "Toldo Smart",
        description: "Diseño compacto y versátil. Ideal para balcones y terrazas medianas con una estética minimalista.",
        image: "/img/smart-principal.jpg",
        specs: {
          medidas: "Ancho hasta 5.00m | Salida hasta 2.50m",
          soportes: ["Black", "White"],
          telas: [
            "Soltis 96 - Black", "Soltis 96 - White", "Soltis 96 - Grey",
            "Screen Outdoor - Black/Brown", "Screen Outdoor - White", "Screen Outdoor - Grey",
            "Acrílica Advance - Black", "Acrílica Advance - Beige", "Acrílica Advance - White", "Acrílica Advance - Grey"
          ]
        }
      },
      {
        id: "ares",
        name: "Toldo Ares",
        description: "Sistema de brazos articulados con cofre de protección total. El máximo exponente en durabilidad y diseño.",
        image: "/img/ares-principal.png",
        specs: {
          medidas: "Ancho hasta 6.00m | Salida hasta 3.50m",
          soportes: ["Black", "White"],
          telas: [
            "Soltis 96 - Black", "Soltis 96 - White", "Soltis 96 - Grey",
            "Screen Outdoor - Black/Brown", "Screen Outdoor - White", "Screen Outdoor - Grey",
            "Acrílica Advance - Black", "Acrílica Advance - Beige", "Acrílica Advance - White", "Acrílica Advance - Grey"
          ]
        }
      }
    ]
  },
  {
    id: "toldos-punto-recto",
    title: "Toldos Punto Recto",
    description: "La solución clásica para ventanas, con brazos pivotantes de alta tensión.",
    products: [
      {
        id: "indico",
        name: "Toldo Indico",
        description: "Sistema clásico con brazos de tensión progresiva. Ideal para ventanas donde se busca control solar y estética tradicional.",
        image: "/img/indico-principal.png",
        specs: {
          medidas: "Ancho hasta 4.00m | Brazos hasta 1.50m",
          soportes: ["Black", "White"],
          telas: [
            "Soltis 96 - Black", "Soltis 96 - White", "Soltis 96 - Grey",
            "Screen Outdoor - Black/Brown", "Screen Outdoor - White", "Screen Outdoor - Grey",
            "Acrílica Advance - Black", "Acrílica Advance - Beige", "Acrílica Advance - White", "Acrílica Advance - Grey"
          ]
        }
      }
    ]
  }
];
