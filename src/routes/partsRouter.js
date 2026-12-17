import { Router } from "express";
import * as partsController from "../controllers/partsController.js";

const router = Router();

router.get("/parts", partsController.partsGet);
router.get("/parts/new", partsController.partsGetNew);
router.post("/parts/new", partsController.partsPostNew);
router.get("/parts/:id", partsController.partsGetById);
router.post("/parts/:id/edit", partsController.partsPostEdit);
router.post("/parts/:id/delete", partsController.partsPostDelete);

export default router;
