import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: 'Camiseta Hombre Universitario',
      description: 'Camiseta cómoda y deportiva para hombres.',
      price: 229,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Ropa de algodón para hombres - Blanco',
      description: 'Conjunto cómodo de algodón para hombres en color blanco.',
      price: 229,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Ropa de algodón corta para mujeres - Verde',
      description: 'Ropa de algodón en color verde.',
      price: 189,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Ropa de PU retro para hombres - Marrón',
      description: 'Chaqueta de PU estilo retro para hombres en color marrón.',
      price: 179,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Set Conjunto de Ropa Rojo 3 Piezas 4 Años',
      description: 'Conjunto de ropa infantil en rojo para niños de 4 años.',
      price: 129,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Short Para Hombre Crossfire Submersible Plomo',
      description: 'Short deportivo para hombre, color plomo.',
      price: 139.30,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Short Chameleon Mágico Cambia Color Tela Sensible Temperatura',
      description: 'Short que cambia de color con la temperatura.',
      price: 39.90,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
    {
      name: 'Polo Kids Manga Corta',
      description: 'Polo manga corta para niños.',
      price: 22.90,
      category: 'Ropa',
      imageUrl: null,  // Dejamos el campo vacío para asignar imágenes desde el frontend
    },
  ];

  // Insertar productos en la base de datos
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('Productos agregados exitosamente!');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

