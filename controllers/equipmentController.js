const Equipment = require("../models/Equipment");

// CREATE
const createEquipment = async (req, res) => {
    try {
        const data = await Equipment.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// READ ALL
const getEquipment = async (req, res) => {
    try {
        const data = await Equipment.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSingleEquipment = async (req, res) => {
    try {
        const data = await Equipment.findById(req.params.id);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEquipment = async (req, res) => {
    try {
        const data = await Equipment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteEquipment = async (req, res) => {
    try {
        await Equipment.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createEquipment,
    getEquipment,
    getSingleEquipment,
    updateEquipment,
    deleteEquipment
};