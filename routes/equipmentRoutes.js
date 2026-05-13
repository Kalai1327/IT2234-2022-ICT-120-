const express = require("express");
const router = express.Router();

const {
    createEquipment,
    getEquipment,
    getSingleEquipment,
    updateEquipment,
    deleteEquipment
} = require("../controllers/equipmentController");

router.post("/", createEquipment);
router.get("/", getEquipment);


router.get("/:id", getSingleEquipment);
router.put("/:id", updateEquipment);
router.delete("/:id", deleteEquipment);

module.exports = router;