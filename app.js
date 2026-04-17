const express = require("express");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.json());

let models = [];

app.get("/", (req, res) => {
  res.json("Hello World");
});

app.get("/cars/", (req, res) => {
  res.json({ models: models, status: 200 });
});

app.post("/cars/", (req, res) => {
  let { name, year } = req.body;
  const model = {
    name: name,
    year: year,
  };
  models.push(model);
  res.json({ status: 200, message: "Car added successfully" });
});

app.put("/cars/:name", (req, res) => {
  let { name } = req.params;
  let { year } = req.body;
  models.find((o, i) => {
    if (o.name === name) {
      models[i] = {
        name: name,
        year: year,
      };
    }
    return true;
  });
  res.json({ status: 200, message: "Car updated successfully" });
});

app.delete("/cars/:name", (req, res) => {
  let { name } = req.params;
  models.find((o, i) => {
    if (o.name === name) {
        models.splice(models[i], 1);    
      }; 
    return true;
  });
  res.json({ status: 200, message: "Car deleted successfully" });
});

app.listen(8088);
