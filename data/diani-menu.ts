import type { MenuData, LocationData, MenuItem } from "@/types/menu";

export const dianiLocation: LocationData = {
  name: "Havana Bar & Restaurant",
  address: "Diani Beach Road, Diani Beach, Kenya",
  phone: "+254724803452",
  email: "info@havana.co.ke",
  tillNumber: "899654",
  orderingPlatforms: ["Glovo"],
  services: ["Dine-in", "Kerbside pickup", "Delivery"],
  hours: "Closes at 1:00 AM",
};

const dish = (
  id: string,
  name: string,
  price: number,
  description?: string,
  options?: MenuItem["options"],
): MenuItem => ({ id, name, price, description, options });

const priced = (
  id: string,
  name: string,
  priceOptions: { label: string; price: number }[],
  description?: string,
): MenuItem => ({ id, name, priceOptions, description });

export const dianiMenu: MenuData = {
  location: "Diani",
  currency: "KES",
  notices: [],
  categories: [
    {
      id: "starters",
      name: "Starters",
      items: [
        dish(
          "seafood-noodle-soup",
          "Seafood Noodle Soup",
          850,
          "Lemongrass, chilli and coconut.",
        ),
        dish(
          "crunchy-seafood-bites",
          "Crunchy Seafood Bites",
          1500,
          "Fish, squid and prawns with dipping sauces. Sharing platter.",
        ),
        dish(
          "chicken-satay",
          "Chicken Satay Skewers",
          990,
          "Served with spicy coconut and peanut sauce.",
        ),
        dish(
          "grilled-calamari",
          "Grilled Calamari",
          1250,
          "Roasted garlic, Kalamata olives, tomatoes and capers.",
        ),
        dish(
          "avocado-tomato-salad",
          "Avocado & Tomato Salad",
          650,
          "Fresh avocado and tomato salad.",
          [
            {
              label: "Add chicken",
              choices: ["Chicken (+ KSh 400)"],
              additionalPrice: 400,
            },
          ],
        ),
        dish(
          "halloumi-vegetable-salad",
          "Grilled Halloumi & Vegetable Salad",
          950,
          "Served with balsamic dressing.",
        ),
        dish(
          "quesadilla-guacamole",
          "Quesadilla with Guacamole",
          950,
          "Served with guacamole.",
          [{ label: "Filling", choices: ["Shrimp", "Chicken"] }],
        ),
        dish(
          "grilled-prawns-avocado",
          "Grilled Prawns with Avocado Salsa",
          1490,
          "Olive oil, garlic and chilli.",
        ),
        dish("avocado-prawn-cocktail", "Avocado Prawn Cocktail", 1150),
      ],
    },

    {
      id: "bar-bites-tacos",
      name: "Bar Bites & Tacos",
      items: [
        dish(
          "fish-fingers",
          "Fish Fingers",
          990,
          "Served with chips and tartar sauce.",
        ),
        dish("bbq-pork-ribs", "BBQ Pork Ribs", 1100),
        dish(
          "currywurst",
          "Currywurst (Pork Sausage)",
          700,
          "Served with chips.",
        ),
        dish("guacamole-chips", "Guacamole with Tortilla Chips", 450),
        dish("tortilla-melted-cheese", "Tortilla with Melted Cheese", 790),
        dish(
          "grilled-fish-tacos",
          "Grilled Fish Tacos",
          1290,
          "Guacamole, corn salsa and pickled cabbage.",
        ),
        dish(
          "shawarma-tacos",
          "Shawarma Tacos",
          1290,
          "Chicken with guacamole and yogurt sauce.",
        ),
        dish("pork-chicken-nachos", "Pork / Chicken Nachos", 1190),
        dish(
          "chicken-wings",
          "Chicken Wings",
          850,
          "Your choice of Buffalo, BBQ or Gochujang sauce.",
          [{ label: "Sauce", choices: ["Buffalo Style", "BBQ", "Gochujang"] }],
        ),
        dish(
          "mushroom-tacos",
          "Pan-Roasted Mushroom Tacos",
          1190,
          "Chipotle, feta and guacamole.",
        ),
        dish(
          "crispy-pork-tacos",
          "Crispy Pork & Onion Tacos",
          1290,
          "Guacamole and salsa.",
        ),
        dish(
          "chilli-beef-tacos",
          "Chilli Beef Tacos",
          1290,
          "Onions, cilantro, feta and avocado.",
        ),
        dish(
          "cuban-sandwich",
          "Cuban Sandwich",
          1190,
          "Baguette with ham, roasted pork and pickles.",
        ),
        dish(
          "philly-steak-sandwich",
          "Philly Steak Sandwich",
          1190,
          "Roasted beef, provolone, caramelised onion and aioli.",
        ),
      ],
    },

    {
      id: "mains",
      name: "Mains",
      items: [
        dish(
          "catch-of-the-day",
          "Catch of the Day",
          1290,
          "Served with Zanzi-style tomato, coconut and tamarind sauce.",
        ),
        dish(
          "beer-battered-fish",
          "Beer-Battered Fish 'n' Chips",
          1090,
          "Served with tartar sauce.",
        ),
        dish(
          "mixed-seafood-grill",
          "Mixed Seafood Grill (For Two)",
          4000,
          "Prawns, calamari and fish with chilli dressing.",
        ),
        dish(
          "linguine-scampi",
          "Linguine Scampi",
          1760,
          "Prawns, garlic, chilli and Parmesan.",
        ),
        dish(
          "red-prawns-curry",
          "Red Prawns Curry",
          1720,
          "Lemongrass, chilli, coconut and basil.",
        ),
        dish(
          "mushroom-linguine",
          "Assorted Mushroom Linguine",
          1490,
          "Spinach, goat cheese, Pecorino and chilli flakes.",
        ),
        dish(
          "beef-stroganoff",
          "Beef Stroganoff with Fettuccine",
          1590,
          "Sautéed mushrooms and sour cream.",
        ),
        dish(
          "baby-back-ribs",
          "BBQ Baby Back Ribs – Full Rack",
          1600,
          "Served with sautéed potatoes and kachumbari.",
        ),
        dish(
          "beef-stew",
          "Beef Stew with Ugali & Spinach",
          1350,
          "Tomatoes, mirepoix and paprika.",
        ),
        dish(
          "jollof-rice",
          "Spicy Jollof Rice",
          1490,
          "Served with chicken and prawn kebabs.",
        ),
        dish(
          "stuffed-butterfly-fillet",
          "Stuffed Butterfly Beef Fillet",
          1990,
          "Cheesy onions and tequila blue cheese sauce.",
        ),
        dish(
          "pork-hunter-schnitzel",
          "Pork 'Hunter' Schnitzel",
          1600,
          "Served with mushroom sauce.",
        ),
        dish(
          "angus-short-rib-massaman",
          "Braised Angus Short Ribs Massaman Curry",
          1690,
          "Coconut milk, lemongrass, chilli, peanuts and tamarind.",
        ),
        dish(
          "chicken-cordon-bleu",
          "Chicken Cordon Bleu with Gravy",
          1760,
          "Stuffed with bacon and cheese.",
        ),
        dish(
          "grilled-sirloin",
          "Grilled Sirloin Steak",
          1720,
          "Served with pepper sauce or mushroom sauce.",
          [{ label: "Sauce", choices: ["Pepper Sauce", "Mushroom Sauce"] }],
        ),
        dish(
          "tallarin-saltado",
          "Tallarin Saltado",
          1590,
          "Fried beef strips with noodles.",
        ),
        dish(
          "grilled-herbed-chicken",
          "Grilled Herbed Chicken Breast",
          1350,
          "Served with dill mushroom sauce.",
        ),
        dish(
          "swahili-chicken-curry",
          "Swahili Chicken Coconut Curry",
          1390,
          "Plantains, lemongrass and basil.",
        ),
        dish(
          "roasted-spring-chicken",
          "Roasted Full Spring Chicken",
          1690,
          "Served with chimichurri and chips.",
        ),
      ],
    },

    {
      id: "burgers",
      name: "Burgers",
      items: [
        dish(
          "kims-cheeseburger",
          "Kim's Special Cheeseburger",
          990,
          "Made with tangy blue cheese.",
        ),
        dish("bacon-double-cheeseburger", "Bacon Double Cheeseburger", 1290),
        dish(
          "bbq-chicken-bacon-burger",
          "BBQ Chicken & Bacon Cheeseburger",
          1050,
        ),
        dish("mexican-beanburger", "Mexican Beanburger", 950, "Vegetarian."),
      ],
    },

    {
      id: "pizza-focaccia",
      name: "Pizza & Focaccia",
      items: [
        dish("focaccia-ham", "Focaccia with Cured Ham", 650),
        dish(
          "focaccia-rosemary",
          "Focaccia with Olive Oil & Rosemary",
          300,
          "Extra virgin olive oil and rosemary.",
        ),
        dish(
          "focaccia-capri",
          "Focaccia Capri",
          650,
          "Mozzarella and fresh tomato.",
        ),
        dish(
          "pizza-margherita",
          "Pizza Margherita",
          850,
          "Mozzarella, tomato and basil.",
        ),
        dish(
          "pizza-gamberi",
          "Pizza Gamberi",
          1200,
          "Mozzarella, tomato and prawns.",
        ),
        dish(
          "pizza-romana",
          "Pizza Romana",
          990,
          "Mozzarella, capers and anchovy.",
        ),
        dish(
          "pizza-havana",
          "Pizza Havana",
          1290,
          "Mozzarella, tomato and mixed seafood.",
        ),
        dish(
          "pizza-pepperoni",
          "Pizza Pepperoni",
          1190,
          "Mozzarella, tomato and beef pepperoni.",
        ),
        dish(
          "pizza-diavola",
          "Pizza Diavola",
          1300,
          "Mozzarella, tomato and spicy salami.",
        ),
        dish(
          "pizza-prosciutto-funghi",
          "Pizza Prosciutto & Funghi",
          1250,
          "Mozzarella, tomato, ham and mushrooms.",
        ),
        dish(
          "pizza-vegetariana",
          "Pizza Vegetariana",
          990,
          "Mozzarella, tomato and mixed vegetables.",
        ),
        dish(
          "pizza-bbq-chicken",
          "Pizza BBQ Chicken",
          1150,
          "Mozzarella, tomato, BBQ chicken and onions.",
        ),
        dish(
          "pizza-tonno",
          "Pizza Tonno e Cipolle",
          1150,
          "Mozzarella, tomato, tuna and onion.",
        ),
        dish(
          "pizza-pollo",
          "Pizza Pollo",
          1100,
          "Mozzarella, tomato and chicken.",
        ),
        dish(
          "pizza-hawaii",
          "Pizza Hawaii",
          1190,
          "Mozzarella, tomato, ham, bacon and pineapple.",
        ),
        dish(
          "pizza-bolognese",
          "Pizza Bolognese",
          1090,
          "Mozzarella, tomato, Bolognese sauce and onion.",
        ),
      ],
    },

    {
      id: "kids",
      name: "For the Kids",
      items: [
        dish(
          "kids-grilled-cheese",
          "Grilled Cheese Sandwich",
          400,
          "Served with chips.",
        ),
        dish("kids-mini-pizza", "Mini Pizza", 650, "With choice of topping."),
        dish("kids-fish-sticks", "Fish Sticks", 500),
        dish("kids-chicken-nuggets", "Chicken Nuggets with Chips", 650),
        dish("kids-spaghetti", "Spaghetti Bolognese", 750),
        dish(
          "kids-beef-slider",
          "Beef Slider",
          680,
          "Small burger with melted cheese and chips.",
        ),
      ],
    },

    {
      id: "desserts",
      name: "Desserts",
      items: [
        dish(
          "crepe-suzette",
          "Crêpe Suzette",
          450,
          "Thin pancakes with orange sauce and cream.",
        ),
        dish(
          "chocolate-truffles",
          "Chocolate Truffles",
          600,
          "Strawberries, ice cream and chocolate crumble.",
        ),
        dish(
          "sopaipillas",
          "Sopaipillas",
          450,
          "Fried pastry served with honey and ice cream.",
        ),
      ],
    },

    {
      id: "breakfast-brunch",
      name: "Breakfast & Brunch",
      items: [
        dish("honey-yogurt-fruit", "Honey Yogurt Fruit Salad", 650),
        dish("crepes-nutella", "Crêpes with Nutella and Banana", 550),
        dish(
          "avocado-toast",
          "Avocado Toast with Feta, Bacon & Poached Eggs",
          690,
        ),
        dish(
          "halloumi-tacos",
          "Grilled Halloumi Tacos",
          690,
          "Mango avocado salsa with Sambal Oelek chilli dressing.",
        ),
        dish(
          "bacon-eggs-sandwich",
          "Bacon, Eggs, Cheese & Avocado Sandwich",
          690,
          "Caramelised onions and spicy mayonnaise.",
        ),
        dish(
          "hash-brown-tacos",
          "Hash Brown with Eggs, Bacon, Tomatoes & Mushroom Tacos",
          790,
        ),
        dish(
          "sausage-peppers-sandwich",
          "Sausage & Peppers Sandwich",
          790,
          "Cheese, onions and basil aioli on a roll.",
        ),
        dish(
          "patty-melt",
          "Patty Melt",
          790,
          "Cheeseburger on toast with caramelised onions and fried egg.",
        ),
        dish(
          "four-egg-omelet",
          "4-Egg Omelet with Peppers",
          450,
          "Chilli and cheddar cheese.",
        ),
        dish("classic-omelet", "Classic Omelet", 350),
        dish(
          "all-american-breakfast",
          "All American Breakfast",
          890,
          "Pancakes, fried eggs, roast potatoes, bacon and sausages.",
        ),
      ],
    },

    {
      id: "kenya-coffee",
      name: "Kenya Coffee",
      items: [
        priced("espresso", "Espresso", [
          { label: "Single", price: 180 },
          { label: "Double", price: 220 },
        ]),
        priced("espresso-macchiato", "Espresso Macchiato", [
          { label: "Single", price: 210 },
          { label: "Double", price: 260 },
        ]),
        priced("cappuccino", "Cappuccino", [
          { label: "Single", price: 220 },
          { label: "Double", price: 290 },
        ]),
        dish("caffe-latte", "Caffè Latte", 250),
        priced("americano", "Caffè Americano", [
          { label: "Single", price: 200 },
          { label: "Double", price: 250 },
        ]),
        priced("black-coffee", "Black Coffee", [
          { label: "Single", price: 200 },
          { label: "Double", price: 270 },
        ]),
        dish("iced-latte", "Iced Latte", 250),
        dish(
          "affogato",
          "Affogato",
          400,
          "Espresso poured over a scoop of vanilla ice cream.",
        ),
        dish(
          "carajillo",
          "Carajillo",
          450,
          "Espresso with a shot of Cuban rum.",
        ),
        dish("irish-coffee", "Irish Coffee", 700),
      ],
    },

    {
      id: "soft-drinks",
      name: "Soft Drinks",
      items: [
        dish(
          "soda",
          "Soda",
          150,
          "Coke, Fanta, Sprite, tonic water, ginger ale or club soda.",
          [
            {
              label: "Choice",
              choices: [
                "Coke",
                "Fanta",
                "Sprite",
                "Tonic Water",
                "Ginger Ale",
                "Club Soda",
              ],
            },
          ],
        ),
        priced("aquelle-still", "Aquelle Still", [
          { label: "Small", price: 100 },
          { label: "Large", price: 200 },
        ]),
        priced("aquelle-sparkling", "Aquelle Sparkling", [
          { label: "Small", price: 150 },
          { label: "Large", price: 250 },
        ]),
        priced("keringet-still", "Keringet Still", [
          { label: "Small", price: 120 },
          { label: "Large", price: 250 },
        ]),
        priced("keringet-sparkling", "Keringet Sparkling", [
          { label: "Small", price: 150 },
          { label: "Large", price: 250 },
        ]),
        dish("fresh-lemonade", "Fresh Lemonade", 300),
        dish("red-bull", "Red Bull", 350),
        dish("mint-water", "Mint Water", 70),
        dish(
          "fresh-juices",
          "Fresh Juices",
          300,
          "Pineapple and mint, watermelon or passion.",
          [
            {
              label: "Flavour",
              choices: ["Pineapple & Mint", "Watermelon", "Passion"],
            },
          ],
        ),
      ],
    },

    {
      id: "rum",
      name: "Rum",
      items: [
        dish("havana-club", "Havana Club", 250),
        dish("havana-club-sp", "Havana Club SP", 300),
        dish("havana-7-years", "Havana 7 Years", 350),
        dish("bacardi", "Bacardi", 250),
        dish("myers", "Myers", 250),
        dish("captain-morgan-black", "Captain Morgan Black", 250),
        dish("malibu", "Malibu", 250),
        dish("captain-morgan-spice", "Captain Morgan Spice", 300),
        dish("kenya-cane", "Kenya Cane", 150),
      ],
    },

    {
      id: "spirits",
      name: "Spirits",
      items: [
        dish("grey-goose", "Grey Goose Vodka", 400),
        dish("ciroc", "Cîroc Vodka", 350),
        dish("absolut", "Absolut Vodka", 250),
        dish("ketel-one", "Ketel One Vodka", 250),
        dish("smirnoff", "Smirnoff Vodka", 200),
        dish("don-julio-reposado", "Don Julio Reposado", 400),
        dish("don-julio-normal", "Don Julio", 400),
        dish("don-julio-anejo", "Don Julio Añejo", 450),
        dish("jose-cuervo-gold", "Jose Cuervo Gold", 250),
        dish("jose-cuervo-silver", "Jose Cuervo Silver", 250),
        dish("olmeca-gold", "Olmeca Gold", 250),
        dish("olmeca-silver", "Olmeca Silver", 250),
        dish("olmeca-chocolate", "Olmeca Chocolate", 350),
        dish("camino-clear", "Camino Clear", 250),
        dish("martini-rosso", "Martini Rosso", 300),
        dish("martini-dry", "Martini Dry", 300),
        dish("amarula", "Amarula", 250),
        dish("baileys", "Baileys", 250),
        dish("cointreau", "Cointreau", 300),
        dish("kahlua", "Kahlúa", 250),
        dish("aperol", "Aperol", 250),
        dish("campari", "Campari", 300),
        dish("southern-comfort", "Southern Comfort", 250),
        dish("jagermeister", "Jägermeister", 300),
        dish("triple-sec", "Triple Sec", 250),
        dish("pernod", "Pernod", 250),
        dish("ricard", "Ricard", 250),
      ],
    },

    {
      id: "wine",
      name: "Wine",
      items: [
        dish("house-wine", "House Wine – White / Red", 430, "By the glass."),
        priced("gato-negro", "Gato Negro – Red / White", [
          { label: "Bottle", price: 2000 },
        ]),
        priced("nederburg", "Nederburg – Red / White", [
          { label: "Bottle", price: 2800 },
        ]),
        priced("frontera-bottle", "Frontera – Red / White", [
          { label: "Bottle", price: 2000 },
          { label: "Glass", price: 430 },
        ]),
        priced("tilia-chardonnay", "Tilia Chardonnay", [
          { label: "Bottle", price: 2800 },
        ]),
        priced("tilia-malbec", "Tilia Malbec", [
          { label: "Bottle", price: 2800 },
        ]),
        priced("culemborg-bottle", "Culemborg – Red / White", [
          { label: "Bottle", price: 2000 },
          { label: "Glass", price: 430 },
        ]),
        priced("mucho-mas", "Mucho Mas – Red / White", [
          { label: "Bottle", price: 3200 },
        ]),
        priced("saint-celine", "Saint Celine Sweet Wine – White / Red", [
          { label: "Bottle", price: 2000 },
        ]),
        priced("four-cousins", "Four Cousins Sweet – Red / White", [
          { label: "Bottle", price: 2000 },
        ]),
        dish(
          "fourth-street-white",
          "4th Street / Four Cousins White",
          400,
          "By the glass.",
        ),
        dish(
          "fourth-street-red",
          "4th Street / Four Cousins Red",
          400,
          "By the glass.",
        ),
        dish("sangria", "Sangria", 600, "By the glass."),
      ],
    },

    {
      id: "whiskey",
      name: "Whiskey",
      items: [
        dish("famous-grouse", "Famous Grouse", 250),
        dish("jb-rave", "JB Rave", 250),
        dish("jw-red", "Johnnie Walker Red Label", 300),
        dish("jw-black", "Johnnie Walker Black Label", 400),
        dish("jw-double-black", "Johnnie Walker Double Black", 450),
        dish("singleton-15", "Singleton 15 Years", 500),
        dish("singleton-12", "Singleton 12 Years", 400),
        dish("jameson", "Jameson", 250),
        dish("jameson-black-barrel", "Jameson Black Barrel", 300),
        dish("jack-daniels", "Jack Daniel's", 300),
        dish("jack-daniels-honey", "Jack Daniel's Honey", 350),
        dish("bulleit", "Bulleit Frontier Whiskey", 400),
        dish("glenfiddich-15", "Glenfiddich 15 Years", 600),
        dish("glenfiddich-12", "Glenfiddich 12 Years", 500),
        dish("glenfiddich-18", "Glenfiddich 18 Years", 700),
        dish("lagavulin", "Lagavulin", 700),
        dish("talisker", "Talisker", 500),
        dish("cragganmore", "Cragganmore", 450),
        dish("glenkinchie", "Glenkinchie", 500),
        dish("glenmorangie", "Glenmorangie", 600),
      ],
    },

    {
      id: "beer",
      name: "Beer",
      items: [
        dish("tusker", "Tusker", 350),
        dish("tusker-lite", "Tusker Lite", 350),
        dish("tusker-malt", "Tusker Malt", 350),
        dish("pilsner", "Pilsner", 350),
        dish("guinness-kubwa", "Guinness Kubwa", 400),
        dish("black-ice", "Black Ice", 350),
        dish("white-cap-crisp", "White Cap Crisp", 400),
        dish("heineken", "Heineken", 430),
        dish("savanna", "Savanna", 450),
        dish("corona", "Corona", 450),
        dish("desperado", "Desperado", 450),
      ],
    },

    {
      id: "gin",
      name: "Gin",
      items: [
        dish("gordons", "Gordon's Gin", 250),
        dish("gordons-pink", "Gordon's Pink Gin", 300),
        dish("gilbeys", "Gilbey's Gin", 200),
        dish("tanqueray", "Tanqueray Gin", 300),
        dish("tanqueray-10", "Tanqueray 10", 350),
        dish("hendricks", "Hendrick's", 350),
        dish("bombay", "Bombay", 300),
        dish("beefeater", "Beefeater Gin", 250),
      ],
    },

    {
      id: "sparkling-wine",
      name: "Sparkling Wine",
      items: [
        priced("martini-prosecco", "Martini Prosecco", [
          { label: "Bottle", price: 3500 },
        ]),
        priced("fragolino", "Fragolino", [{ label: "Bottle", price: 3500 }]),
      ],
    },
  ],
};
