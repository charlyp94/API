import { Router } from "express";
import { get, post, delt, update } from "../controllers/usuario.controller.js";

const router = Router();

router.get("/api/usuario", get);
router.post("/api/usuario", post);
router.delete("/api/usuario/:id", delt);
router.put("/api/usuario/:id", update);

export default router;