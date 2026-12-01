import type { MenuData, LocationData } from "@/types/menu";

export const nairobiLocation: LocationData = {
  name: "Havana Bar & Restaurant",
  address: "33 Woodvale Grove, Nairobi, Kenya",
  phone: "+254795984345",
  email: "info@havana.co.ke",
  tillNumber: "945941",
  orderingPlatforms: ["Glovo", "Uber Eats"],
};

export const nairobiMenu: MenuData = {
  location: "Nairobi",
  currency: "KES",
  notices: ["All prices include 16% VAT and 2% Tourism Fund Levy."],

  categories: [
    {
      id: "appetizers",
      name: "Appetizers",
      items: [
        {
          id: "quesadilla",
          name: "Quesadilla",
          price: 850,
          description:
            "Tortilla filled with chicken, prawns or vegetables, served with guacamole.",
          options: [
            {
              label: "Filling",
              choices: ["Chicken", "Prawns", "Vegetables"],
            },
          ],
        },
        {
          id: "spicy-baby-calamari",
          name: "Spicy Baby Calamari",
          price: 950,
          description: "Sautéed in olive oil, garlic and paprika. Rum-flamed.",
        },
        {
          id: "grilled-prawns-avocado",
          name: "Grilled Prawns with Avocado Salsa",
          price: 1490,
          description:
            "Grilled in spicy garlic herb butter. Served on or off the shell.",
        },
        {
          id: "patata-bravas",
          name: "Patata Bravas with Chorizo",
          price: 650,
          description: "Fried potato wedges with spicy sausage.",
        },
        {
          id: "spicy-thai-prawn-soup",
          name: "Spicy Thai Prawn Soup",
          price: 800,
          description: "Classic Tom Yum Goong.",
        },
        {
          id: "avocado-tomato-salad",
          name: "Avocado & Tomato Salad",
          price: 450,
          description: "Served in vinaigrette.",
          options: [
            {
              label: "Add to salad",
              choices: ["Chicken", "Halloumi", "Artichoke"],
              additionalPrice: 400,
            },
          ],
        },
        {
          id: "chicken-coconut-soup",
          name: "Chicken Coconut Soup",
          price: 800,
          description: "Thai Tom Kha Ghai.",
        },
      ],
    },

    {
      id: "tacos-nachos",
      name: "Tacos & Nachos",
      items: [
        {
          id: "pork-carnitas",
          name: "Pork Carnitas",
          price: 1090,
          description: "Crispy pulled pork with guacamole and tomato salsa.",
        },
        {
          id: "greek-lamb-tacos",
          name: "Greek Lamb Tacos",
          price: 1190,
          description:
            "Roasted lamb shoulder with pickled salsa, served in a feta tzatziki sauce.",
        },
        {
          id: "beef-bulgogi-tacos",
          name: "Beef Bulgogi Tacos",
          price: 1190,
          description: "Korean-style BBQ beef shreds in spicy mayonnaise.",
        },
        {
          id: "chicken-carnita-tacos",
          name: "Chicken Carnita Tacos",
          price: 850,
          description:
            "Crispy chicken with guacamole, scallions and jalapeños.",
        },
        {
          id: "baja-fish-tacos",
          name: "Classic Baja Fish Tacos",
          price: 850,
          description: "Snapper with guacamole, cabbage and chilli sauce.",
        },
        {
          id: "nachos",
          name: "Nachos",
          price: 800,
          description:
            "House-made tortilla chips with melted cheese, guacamole, pico de gallo and sour cream.",
        },
      ],
    },

    {
      id: "steaks-ribs",
      name: "Steaks & Ribs",
      items: [
        {
          id: "stuffed-butterfly-fillet",
          name: "Stuffed Butterfly Fillet Steak",
          price: 1990,
          description:
            "Grilled fillet filled with melted cheddar cheese and fried onions. Served with blue cheese sauce.",
        },
        {
          id: "bbq-baby-back-ribs",
          name: "BBQ Baby Back Ribs",
          price: 1600,
          description:
            "Perfectly cooked ribs topped with our signature barbecue sauce.",
        },
        {
          id: "pork-schnitzel",
          name: "Pork Schnitzel – Hunter Style",
          price: 1600,
          description: "Breadcrumbed pork escalope with creamy mushroom sauce.",
        },
        {
          id: "grilled-sirloin",
          name: "Grilled Sirloin Steak",
          price: 1700,
          description: "Served with your choice of steak sauce.",
          options: [
            {
              label: "Extra toppings",
              choices: [
                "Fried Egg (+ KSh 100)",
                "Mushrooms (+ KSh 250)",
                "Grilled Prawns (+ KSh 700)",
              ],
            },
            {
              label: "Steak sauce",
              choices: ["Creamy Brandy-Pepper", "Mushroom-Mustard"],
            },
          ],
        },
      ],
    },

    {
      id: "fish-seafood",
      name: "Fish & Seafood",
      items: [
        {
          id: "indian-ocean-red-snapper",
          name: "Grilled Indian Ocean Red Snapper",
          price: 1290,
          description: "Served with your choice of sauce.",
          options: [
            {
              label: "Sauce",
              choices: ["Lemon, Caper & Dill Butter", "Swahili Coconut"],
            },
          ],
        },
        {
          id: "sauteed-prawns",
          name: "Sautéed Prawns",
          price: 1720,
          description: "Served in your choice of sauce.",
          options: [
            {
              label: "Sauce",
              choices: ["Thai Red Coconut Curry", "Spicy Creamy Coriander"],
            },
          ],
        },
        {
          id: "linguine-scampi",
          name: "Linguine Scampi",
          price: 1750,
          description:
            "Pasta with sautéed garlic prawns, chilli flakes, truffle oil, oven-dried tomatoes, a dash of white wine and Parmesan.",
        },
        {
          id: "fish-and-chips",
          name: "Fish and Chips",
          price: 1200,
          description: "Battered fish fillet with chips and tartar sauce.",
        },
      ],
    },

    {
      id: "popular-mains",
      name: "Popular Mains",
      items: [
        {
          id: "chimichangas",
          name: "Chimichangas",
          price: 1290,
          description:
            "Crispy tortilla parcels stuffed with grilled beef, chicken or vegetables, roasted chillies and spicy melted cheese. Served with guacamole and green salad.",
          options: [
            {
              label: "Filling",
              choices: ["Beef", "Chicken", "Vegetables"],
            },
          ],
        },
        {
          id: "fajitas",
          name: "Fajitas",
          price: 1490,
          description:
            "A classic sizzling dish served with homemade wheat flour tortillas, refried beans, guacamole, cheese, hot salsa and sour cream.",
          options: [
            {
              label: "Choice of",
              choices: ["Beef", "Chicken", "Vegetables"],
            },
          ],
        },
        {
          id: "enchilada",
          name: "Enchilada",
          price: 1200,
          description:
            "Baked tortilla stuffed with beef or chicken, tomato chipotle sauce and melted mozzarella. Served with sour cream, pico de gallo and guacamole.",
          options: [
            {
              label: "Filling",
              choices: ["Beef", "Chicken"],
            },
          ],
        },
        {
          id: "beef-bacon-lasagne",
          name: "Beef & Bacon Lasagne",
          price: 1550,
          description:
            "Braised beef ribs and bacon in a rich tomato and mushroom sauce, baked with béchamel and topped with cheese.",
        },
        {
          id: "chicken-fettuccine",
          name: "Chicken Fettuccine",
          price: 1290,
          description:
            "Pasta tossed with chicken strips in a creamy bacon and basil sauce.",
        },
      ],
    },

    {
      id: "poultry",
      name: "Poultry",
      items: [
        {
          id: "chicken-cordon-bleu",
          name: "Chicken Cordon Bleu",
          price: 1660,
          description:
            "Chicken breast stuffed with cheese and bacon, served in a rich gravy. A house favourite.",
        },
        {
          id: "red-chicken-curry",
          name: "Red Chicken Curry",
          price: 1390,
          description:
            "Spicy chicken cubes with plantains and green papaya in a sauce of red curry paste, coconut milk and basil.",
        },
        {
          id: "grilled-paprika-chicken",
          name: "Grilled Paprika Chicken Breast",
          price: 1350,
          description: "Served with your choice of sauce.",
          options: [
            {
              label: "Sauce",
              choices: ["Creamy Mushroom", "Wine & Lemon Garlic"],
            },
          ],
        },
      ],
    },

    {
      id: "accompaniments",
      name: "Accompaniments",
      description:
        "Available with main dishes. Please confirm individual selections and availability with the restaurant.",
      items: [
        {
          id: "main-accompaniments",
          name: "Main Dish Accompaniments",
          price: 0,
          description:
            "Choose from garden vegetables, creamed spinach or garden salad, accompanied by creamy mashed potatoes, steamed rice, triple-fried chips or roasted potatoes.",
          options: [
            {
              label: "Vegetable or salad",
              choices: ["Garden Vegetables", "Creamed Spinach", "Garden Salad"],
            },
            {
              label: "Starch",
              choices: [
                "Creamy Mashed Potatoes",
                "Steamed Rice",
                "Triple-Fried Chips",
                "Roasted Potatoes",
              ],
            },
          ],
        },
      ],
    },

    {
      id: "desserts",
      name: "Desserts",
      items: [
        {
          id: "chocolate-fondant",
          name: "Chocolate Fondant",
          price: 650,
          description:
            "Chocolate cake with ice cream, caramel and passion pulp.",
        },
        {
          id: "sticky-toffee-pudding",
          name: "Sticky Toffee Pudding",
          price: 550,
          description: "Sponge cake with caramel and vanilla ice cream.",
        },
        {
          id: "assorted-ice-cream",
          name: "Assorted Ice Cream",
          price: 350,
          description: "Served with topping of the day.",
        },
      ],
    },

    {
      id: "pizza",
      name: "Pizza",
      items: [
        {
          id: "margherita",
          name: "Margherita",
          price: 850,
          description: "Mozzarella, tomato and basil.",
        },
        {
          id: "romana",
          name: "Romana",
          price: 890,
          description: "Mozzarella, tomato, capers and anchovies.",
        },
        {
          id: "diavolo",
          name: "Diavolo",
          price: 890,
          description: "Mozzarella, tomato and spicy salami.",
        },
        {
          id: "tonno-cipolla",
          name: "Tonno & Cipolla",
          price: 890,
          description: "Mozzarella, tomato, tuna and onions.",
        },
        {
          id: "funghi",
          name: "Funghi",
          price: 850,
          description: "Mozzarella, tomato and mushrooms.",
        },
        {
          id: "bolognese",
          name: "Bolognese",
          price: 990,
          description: "Mozzarella, tomato, minced meat and onions.",
        },
        {
          id: "pollo",
          name: "Pollo",
          price: 890,
          description: "Mozzarella, tomato and chicken.",
        },
        {
          id: "vegetariana",
          name: "Vegetariana",
          price: 850,
          description: "Mozzarella, tomato and mixed vegetables.",
        },
        {
          id: "prosciutto-funghi",
          name: "Prosciutto & Funghi",
          price: 890,
          description: "Mozzarella, tomato, ham and mushrooms.",
        },
        {
          id: "havana-pizza",
          name: "Havana",
          price: 1090,
          description: "Mozzarella, tomato and mixed seafood.",
        },
      ],
    },
  ],
};
