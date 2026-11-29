const imageBase = `${import.meta.env.BASE_URL}images/`;

const projects = [
  {
    id: 7,
    slug: "femafoot",
    title: "FEMAFOOT",
    category: "Institutionnel",
    description: "Un ensemble aux façades minérales, organisé autour d’une entrée courbe, de bassins et de jardins.",
    cover: imageBase + "femafoot-entree.webp",
    images: [
      imageBase + "femafoot-facade.webp",
      imageBase + "femafoot-aile.webp",
      imageBase + "femafoot-jardin.webp",
    ],
    preserveImageRatio: true,
    featured: false,
    model: null,
  },
  {
    id: 8,
    slug: "villa-contemporaine",
    title: "Villa contemporaine",
    category: "Résidentiel",
    description: "Une villa aux lignes sobres, avec un séjour en double hauteur et des intérieurs qui associent bois, pierre claire et lumière naturelle.",
    cover: imageBase + "villa-contemporaine-facade.webp",
    images: [
      imageBase + "villa-contemporaine-sejour.webp",
      imageBase + "villa-contemporaine-salon.webp",
      imageBase + "villa-contemporaine-cuisine.webp",
      imageBase + "villa-contemporaine-salle-a-manger.webp",
    ],
    preserveImageRatio: true,
    featured: false,
    model: null,
  },
  {
    id: 1, slug: "maison-minerale", title: "Maison Minérale",
    category: "Résidentiel", location: "Provence, France", year: "2025",
    surface: "240 m²",
    description: "Une résidence contemporaine pensée autour de la lumière, de la matière et du paysage.",
    cover: `${import.meta.env.BASE_URL}images/projet-minerale.webp`,
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600"
    ],
    featured: true, model: null
  },
  {
    id: 2, slug: "villa-horizon", title: "Villa Horizon",
    category: "Résidentiel", location: "Côte d'Azur, France", year: "2024",
    surface: "320 m²",
    description: "Une architecture ouverte sur l'extérieur, où les volumes dialoguent avec la nature.",
    cover: `${import.meta.env.BASE_URL}images/projet-horizon.webp`,
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
    ],
    featured: true, model: null
  },
  {
    id: 3, slug: "espace-nomade", title: "Espace Nomade",
    category: "Commercial", location: "Paris, France", year: "2025",
    surface: "180 m²",
    description: "Un espace professionnel chaleureux aux lignes sobres et aux matériaux naturels.",
    cover: `${import.meta.env.BASE_URL}images/projet-nomade.webp`,
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600"
    ],
    featured: true, model: null
  },
  {
    id: 4, slug: "maison-des-pins", title: "Maison des Pins",
    category: "Résidentiel", location: "Les Landes, France",
    year: "—", surface: "185 m²",
    description: "Une maison de bois et de verre, ouverte sur le sous-bois.",
    cover: `${import.meta.env.BASE_URL}images/projet-pins.webp`,
    images: [], illustrative: true, featured: false, model: null
  },
  {
    id: 5, slug: "la-verriere", title: "La Verrière",
    category: "Commercial", location: "Lyon, France",
    year: "—", surface: "290 m²",
    description: "Un ancien atelier de briques repensé autour d’une grande verrière.",
    cover: `${import.meta.env.BASE_URL}images/projet-verriere.webp`,
    images: [], illustrative: true, featured: false, model: null
  },
  {
    id: 6, slug: "maison-patio", title: "Maison Patio",
    category: "Résidentiel", location: "Montpellier, France",
    year: "—", surface: "210 m²",
    description: "Des volumes en pierre claire autour d’une cour plantée et d’un bassin.",
    cover: `${import.meta.env.BASE_URL}images/projet-patio.webp`,
    images: [], illustrative: true, featured: false, model: null
  }
];
export default projects;