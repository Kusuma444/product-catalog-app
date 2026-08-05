const mongoose = require("mongoose");
// const Product = require("./models/Product");
const Product = require('./uploads/models/Product');

/* ===== CONNECT DB ===== */
mongoose.connect("mongodb://127.0.0.1:27017/eco-products")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.error("MongoDB Error ❌", err));

/* ===== SEED FUNCTION ===== */
const seedProducts = async () => {
  try {
    await Product.deleteMany();
    console.log("Old products deleted 🗑️");

    const names = [
      "Eco Bottle", "Bamboo Toothbrush", "Reusable Bag", "Solar Charger",
      "Eco Notebook", "Wooden Spoon", "Organic Soap", "Steel Straw",
      "Cloth Napkin", "Eco Pen"
    ];

    const categories = [
      "Kitchen", "Personal Care", "Stationery", "Electronics", "Shopping"
    ];

    const descriptions = [
      "Eco-friendly product for daily use 🌱",
      "Sustainable and reusable item",
      "Helps reduce plastic waste",
      "Made from natural materials",
      "Environment-friendly alternative product"
    ];

    const products = [];

    for (let i = 0; i < 50; i++) {
      const name = names[Math.floor(Math.random() * names.length)];
      const category = categories[Math.floor(Math.random() * categories.length)];
      const description = descriptions[Math.floor(Math.random() * descriptions.length)];

      products.push({
        name: `${name} ${i + 1}`,
        category,
        price: Math.floor(Math.random() * 1000) + 100,
        ecoFriendly: Math.random() > 0.3,
        description,

        // ✅ STABLE IMAGE (WORKS ALWAYS)
        image: `https://picsum.photos/300?random=${i}`
      });
    }

    await Product.insertMany(products);
    console.log("50 Products Inserted Successfully 🎉");

  } catch (err) {
    console.error("Error inserting products ❌", err);
  } finally {
    mongoose.connection.close();
    console.log("MongoDB connection closed 🔌");
  }
};

seedProducts();