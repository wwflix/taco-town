import express from "express";

const app = express();
const port = process.env.PORT || 3000;

const recipeJSON =
  '[{"id":"0001","type":"taco","name":"Chicken Taco","price":2.99,"ingredients":{"protein":{"name":"Chicken","preparation":"Grilled"},"salsa":{"name":"Tomato Salsa","spiciness":"Medium"},"toppings":[{"name":"Lettuce","quantity":"1 cup"},{"name":"Cheese","quantity":"1/2 cup"},{"name":"Guacamole","quantity":"2 tablespoons"},{"name":"Sour Cream","quantity":"2 tablespoons"}]}},{"id":"0002","type":"taco","name":"Beef Taco","price":3.49,"ingredients":{"protein":{"name":"Beef","preparation":"Seasoned and Grilled"},"salsa":{"name":"Salsa Verde","spiciness":"Hot"},"toppings":[{"name":"Onions","quantity":"1/4 cup"},{"name":"Cilantro","quantity":"2 tablespoons"},{"name":"Queso Fresco","quantity":"1/4 cup"}]}},{"id":"0003","type":"taco","name":"Fish Taco","price":4.99,"ingredients":{"protein":{"name":"Fish","preparation":"Battered and Fried"},"salsa":{"name":"Chipotle Mayo","spiciness":"Mild"},"toppings":[{"name":"Cabbage Slaw","quantity":"1 cup"},{"name":"Pico de Gallo","quantity":"1/2 cup"},{"name":"Lime Crema","quantity":"2 tablespoons"}]}}]';

const recipes = JSON.parse(recipeJSON);

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index.ejs", { recipe: null });
});

app.post("/recipe", (req, res) => {
  let data;

  switch (req.body.choice) {
    case "chicken":
      data = recipes[0];
      break;

    case "beef":
      data = recipes[1];
      break;

    case "fish":
      data = recipes[2];
      break;

    default:
      return res.status(400).send("Invalid recipe choice");
  }

  res.render("index.ejs", { recipe: data });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port: ${port}`);
});

