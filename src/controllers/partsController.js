import * as brandsDb from "../db/brandsDb.js";
import * as categoriesDb from "../db/categoriesDb.js";
import * as partsDb from "../db/partsDb.js";
import * as vehiclesDb from "../db/vehiclesDb.js";
import { isValidId, MAX_INT, text } from "./validators.js";

// Largest value a NUMERIC(10, 2) column can hold.
const MAX_PRICE = 99_999_999.99;

// Checks a submitted part form. Returns the trimmed values (to refill the
// form) and, if something is wrong, an error message for the user.
async function validatePart(body) {
  const values = {
    name: text(body.name),
    price: text(body.price),
    quantity: text(body.quantity),
    category_id: text(body.category_id),
    brand_id: text(body.brand_id),
  };

  if (!values.name) {
    return { values, error: "Enter a part name." };
  }

  const price = Number(values.price);
  if (
    !/^\d+(\.\d{1,2})?$/.test(values.price) ||
    price <= 0 ||
    price > MAX_PRICE
  ) {
    return {
      values,
      error: "Enter a price between $0.01 and $99,999,999.99.",
    };
  }

  if (!/^\d+$/.test(values.quantity) || Number(values.quantity) > MAX_INT) {
    return {
      values,
      error: "Enter a quantity as a whole number, 0 or more.",
    };
  }

  if (
    !isValidId(values.category_id) ||
    !(await categoriesDb.getCategoryById(values.category_id))
  ) {
    return { values, error: "Choose a category from the list." };
  }

  if (
    !isValidId(values.brand_id) ||
    !(await brandsDb.getBrandById(values.brand_id))
  ) {
    return { values, error: "Choose a brand from the list." };
  }

  return { values };
}

async function findPart(id) {
  return isValidId(id) ? partsDb.getPartById(id) : null;
}

async function renderNewPartForm(res, { values, error } = {}) {
  const [categories, brands] = await Promise.all([
    categoriesDb.getCategories(),
    brandsDb.getBrands(),
  ]);

  res.render("new-part", {
    PageTitle: "Add a part",
    categories,
    brands,
    values,
    error,
  });
}

async function renderPart(res, part, extra = {}) {
  const [categories, brands, vehicles] = await Promise.all([
    categoriesDb.getCategories(),
    brandsDb.getBrands(),
    vehiclesDb.getVehiclesByPartId(part.id),
  ]);

  res.render("part", {
    PageTitle: part.name,
    part,
    categories,
    brands,
    vehicles,
    ...extra,
  });
}

export async function partsGet(req, res) {
  const parts = await partsDb.getAllParts();
  res.render("parts", { PageTitle: "Parts", parts });
}

export async function partsGetById(req, res) {
  const part = await findPart(req.params.id);
  if (!part) {
    res.status(404).send("Part not found.");
    return;
  }

  await renderPart(res, part);
}

export async function partsGetNew(req, res) {
  await renderNewPartForm(res);
}

export async function partsPostNew(req, res) {
  const { values, error } = await validatePart(req.body);
  if (error) {
    res.status(400);
    await renderNewPartForm(res, { values, error });
    return;
  }

  const part = await partsDb.insertNewPart(values);
  if (!part) {
    res.status(409);
    await renderNewPartForm(res, {
      values,
      error: `A part named "${values.name}" already exists.`,
    });
    return;
  }

  res.redirect(`/parts/${part.id}`);
}

// A failed edit re-renders the part page with the edit dialog open, showing
// the error and what the user typed.
export async function partsPostEdit(req, res) {
  const part = await findPart(req.params.id);
  if (!part) {
    res.status(404).send("Part not found.");
    return;
  }

  const { values, error } = await validatePart(req.body);
  if (error) {
    res.status(400);
    await renderPart(res, part, { values, editError: error });
    return;
  }

  const updated = await partsDb.updatePart({ id: part.id, ...values });
  if (!updated) {
    res.status(409);
    await renderPart(res, part, {
      values,
      editError: `A part named "${values.name}" already exists.`,
    });
    return;
  }

  res.redirect(`/parts/${updated.id}`);
}

export async function partsPostDelete(req, res) {
  const { id } = req.params;
  const deleted = isValidId(id) ? await partsDb.deletePart(id) : null;
  if (!deleted) {
    res.status(404).send("Part not found.");
    return;
  }

  res.redirect("/");
}
