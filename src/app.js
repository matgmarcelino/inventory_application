import path from "node:path";
import express from "express";
import categoriesRouter from "./routes/categoriesRouter.js";
import partsRouter from "./routes/partsRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname, "views"));
app.use("/css", express.static(path.join(import.meta.dirname, "css")));

app.use("/", categoriesRouter);
app.use("/", partsRouter);

app.listen(PORT, (err) => {
  if (err) {
    console.err(err.message);
    return;
  }

  console.log(`Listening on port ${PORT}`);
});
