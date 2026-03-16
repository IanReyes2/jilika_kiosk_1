import { prisma } from "./db";

async function main() {
  // Clear existing
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();

  // Seed menu items
  const items = [
    {
      name: "Regular Fries",
      nameFr: "Frites Régulières",
      category: "fries",
      price: 3.99,
      description: "Classic crispy fries",
      descriptionFr: "Frites croustillantes classiques",
      stock: -1,
    },
    {
      name: "Large Fries",
      nameFr: "Frites Grandes",
      category: "fries",
      price: 5.99,
      description: "Extra large portion",
      descriptionFr: "Portion extra grande",
      stock: -1,
    },
    {
      name: "Curly Fries",
      nameFr: "Frites Ondulées",
      category: "fries",
      price: 4.99,
      description: "Spiral cut fries",
      descriptionFr: "Frites en spirale",
      stock: -1,
    },
    {
      name: "Cheese Fries",
      nameFr: "Frites au Fromage",
      category: "sides",
      price: 6.99,
      description: "Fries with melted cheese",
      descriptionFr: "Frites avec fromage fondu",
      stock: -1,
    },
    {
      name: "Onion Rings",
      nameFr: "Rondelles d'Oignon",
      category: "sides",
      price: 4.49,
      description: "Crispy battered onion rings",
      descriptionFr: "Rondelles d'oignon croustillantes",
      stock: 50,
    },
    {
      name: "Cola",
      nameFr: "Cola",
      category: "drinks",
      price: 2.49,
      description: "Classic cola drink",
      descriptionFr: "Boisson cola classique",
      stock: 100,
    },
    {
      name: "Lemonade",
      nameFr: "Limonade",
      category: "drinks",
      price: 2.49,
      description: "Fresh lemonade",
      descriptionFr: "Limonade fraîche",
      stock: 80,
    },
    {
      name: "Fry Combo",
      nameFr: "Combo Frites",
      category: "combos",
      price: 8.99,
      description: "Fries + drink",
      descriptionFr: "Frites + boisson",
      stock: -1,
    },
  ];

  for (const item of items) {
    await prisma.menuItem.create({ data: item });
  }

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
