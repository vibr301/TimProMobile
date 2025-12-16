import express from "express";
import * as advertisementController from "../controllers/advertisementController.js";
// import { verifyToken } from "../middleware/verifyTokens.js"; todo

const router = express.Router();

//Get all the advertisement
router.get("/all", advertisementController.GetAllAdvertisement);
// Met les routes spécifiques avant "/:id" pour éviter le matching prématuré
router.get("/title/:title", advertisementController.GetAdvertisementByTitle);
router.get("/company/:companyid", advertisementController.GetAdvertisementByCompanyId);

//Get the advertisement by ID
router.get("/:id", advertisementController.GetAdvertisementById);

// POST a new advertisement
router.post("/create", advertisementController.CreateAdvertisement);

// PUT update an advertisement
router.put("/update/:id", advertisementController.UpdateAdvertisement);

// DELETE an advertisement
router.delete("/delete/:id", advertisementController.DeleteAdvertisement);

export default router;
export { router };