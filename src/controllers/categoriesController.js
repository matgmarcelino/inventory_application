import * as categoriesDb from "../db/categoriesDb.js";
import { isValidId, text } from "./validators.js";

export async function categoriesGet(req, res) {
  const categories = await categoriesDb.getCategories();
  res.render("home", { categories, PageTitle: "Categories" });
}

function renderNewCategoryForm(res, { error, value } = {}) {
  res.render("new-category", { PageTitle: "Create Category", error, value });
}

async function renderCategory(res, category, extra = {}) {
  const parts = await categoriesDb.getAllCategoryParts(category);
  res.render("category", {
    category,
    parts,
    PageTitle: category.name,
    ...extra,
  });
}

async function findCategory(id) {
  return isValidId(id) ? categoriesDb.getCategoryById(id) : null;
}

export async function categoriesPostNew(req, res) {
  const name = text(req.body.category_name);
  if (!name) {
    res.status(400);
    renderNewCategoryForm(res, {
      error: "Enter a category name.",
      value: name,
    });
    return;
  }

  const category = await categoriesDb.insertCategory({ name });
  if (!category) {
    res.status(409);
    renderNewCategoryForm(res, {
      error: `A category named "${name}" already exists.`,
      value: name,
    });
    return;
  }

  res.redirect(`/categories/${category.id}`);
}

export async function categoriesGetNew(req, res) {
  renderNewCategoryForm(res);
}

export async function categoriesGetCategory(req, res) {
  const category = await findCategory(req.params.id);
  if (!category) {
    res.status(404).send("Category not found.");
    return;
  }

  await renderCategory(res, category);
}

// A failed rename re-renders the category page with the rename dialog open,
// showing the error and the name the user typed.
export async function categoriesPostEdit(req, res) {
  const category = await findCategory(req.params.id);
  if (!category) {
    res.status(404).send("Category not found.");
    return;
  }

  const name = text(req.body.category_name);
  if (!name) {
    res.status(400);
    await renderCategory(res, category, {
      editError: "Enter a category name.",
      value: name,
    });
    return;
  }

  const updated = await categoriesDb.updateCategoryName({
    id: category.id,
    name,
  });
  if (!updated) {
    res.status(409);
    await renderCategory(res, category, {
      editError: `A category named "${name}" already exists.`,
      value: name,
    });
    return;
  }

  res.redirect(`/categories/${updated.id}`);
}

export async function categoriesPostDelete(req, res) {
  const category = await findCategory(req.params.id);
  if (!category) {
    res.status(404).send("Category not found.");
    return;
  }

  const deleted = await categoriesDb.deleteCategory(category);
  if (deleted) {
    res.redirect("/");
    return;
  }

  const count = category.part_count;
  res.status(409);
  await renderCategory(res, category, {
    error: `Can't delete ${category.name} while ${count} ${
      count === 1 ? "part uses" : "parts use"
    } it. Move or delete those parts first.`,
  });
}
