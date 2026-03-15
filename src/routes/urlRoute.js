import express from "express";
import { getAllUrls, getDetailUrl, insertUrl, updateUrl, deleteUrl } from "../controllers/urlController.js";

const router = express.Router();

router.get("/", getAllUrls);
router.get("/:urlAddress", getDetailUrl);
router.post("/", insertUrl);
router.put("/", updateUrl);
router.delete("/", deleteUrl);

export default router;