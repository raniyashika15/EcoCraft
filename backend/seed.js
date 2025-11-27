import mongoose from "mongoose";
import Product from "./models/Product.js";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: "Handmade Bamboo Toothbrush",
    price: 120,
    category: "Bamboo",
    image: "https://m.media-amazon.com/images/I/61NrIDPPK7L.jpg",
    description: "Eco-friendly biodegradable bamboo brush."
  },
  {
    name: "Jute Shopping Bag",
    price: 250,
    category: "Jute",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQPnWnyJPqmOCPV7BpUSk_a1jh03-8_1dWZFoXSCddjiPdvPxGXwg7Nr3OqBP7RVfbcaVwTufFVhIR-hJmlrvZxmVEO4LV5M5Sjst39QWQuDdiJz5co5O0JNA",
    description: "Reusable jute bag for daily use."
  },
  {
    name: "Handmade Soy Candle",
    price: 350,
    category: "Candles",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9i8VoIHeSP_JUTFFvT6td_fND5bvFV9PY6Q&s",
    description: "Long-lasting scented soy candle."
  },
  {
    name: "Clay Water Pot",
    price: 499,
    category: "Clay",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRyTb2RwQ6z1db2FAOV6BbJ1OHPzQSSRNECIw_j8Y7diTS7yW6eNFsUb51ZE67ciiTCV9gi6n77y0aHoAlb2j-8_F1ij0YN5CcnQIQ0183WnzimOa36rxVKJKBGmqxOZn_ze2eN6g&usqp=CAc",
    description: "Natural clay pot keeps water cool."
  },
  {
    name: "Terracotta Cup Set",
    price: 199,
    category: "Terracotta",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSzp2ghR47StBtuj8rYl7vHuKjpxM1_ECfK1zuUxwhoOVx4aEg-DEhN_PM10cxVX8v8LP783OkQD0mm47KCZ8Fh3ZU7RcL_bxv2uKErvcXyHKf30xZF7FHHcc0&usqp=CAc",
    description: "Handmade terracotta kulhad cups."
  },
  {
    name: "Coir Door Mat",
    price: 299,
    category: "Coir",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSxa1IOFJNRQmVipECmTI5W8AsI-W0du2-9EJJwUAT34pd7pfZRAhghI-UM2xDyDumqvcKX9wi4m9c0C3hG888APSaFAEY7uC09fdUjr7Lu&usqp=CAc",
    description: "Natural coir mat, durable & washable."
  }
];

const seedProducts = async () => {
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Products Seeded");
  mongoose.connection.close();
};

seedProducts();
