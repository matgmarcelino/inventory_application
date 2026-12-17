import { Router } from "express";
import * as categoriesController from "../controllers/categoriesController.js";

const router = Router();

router.get("/", categoriesController.categoriesGet);
router.get("/categories/new", categoriesController.categoriesGetNew);
router.post("/categories/new", categoriesController.categoriesPostNew);
router.get("/categories/:id/", categoriesController.categoriesGetCategory);
router.post("/categories/:id/edit", categoriesController.categoriesPostEdit);
router.post(
  "/categories/:id/delete",
  categoriesController.categoriesPostDelete,
);

export default router;
