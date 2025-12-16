import bcrypt from "bcrypt";
import Advertisement from "../models/advertisementSchema.js";
import jwt from "jsonwebtoken";


// Get all Advertisement for the admin tenexa dashboard
export const GetAllAdvertisement = async (req, res) => {
    try {
        const advertisement = await Advertisement.findAll();
        res.status(200).json(advertisement);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};


// Get Advertisement by ID for admin tenexa dashboard
export const GetAdvertisementById = async (req, res) => {
    const { id } = req.params;
    try {
        const advertisement = await Advertisement.findByPk(id);
        if (!advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }
        res.json(advertisement);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error get-Advertisement " + error.message,
        });
    }
};
// Get Advertisement by title for admin tenexa dashboard
export const GetAdvertisementByTitle = async (req, res) => {
    const { title } = req.params;
    try {
        const advertisement = await Advertisement.findAll(
            {
            where:
                { title: title }
        });
        if (!advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }
        res.json(advertisement);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error get-Advertisement-by-name " + error.message,
        });
    }
};

//Get Advertisement by CompanyId for company dashboards
export const GetAdvertisementByCompanyId = async (req, res) => {
    const { companyid } = req.params;
    console.log("\n\nController get ad by company id caled with the id: " + companyid);

    try {
        const advertisement = await Advertisement.findAll(
            {
            where:
                { companyId: companyid }
        });
        if (!advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }
        console.log("Advertisements of the company: ",companyid,"are :",advertisement)
        res.json(advertisement);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error get-Advertisement-by-company-id " + error.message,
        });
    }
};

// POST a new Advertisement for bof companys and Tenexa
export const CreateAdvertisement = async (req, res) => {
    const { title, description, companyId, n_project, sector, city, region ,
            startingDate , endingDate
    } = req.body;
    try {
        const newAdvertisement = await Advertisement.create({
            title,
            description,
            companyId,
            n_project,
            sector,
            city,
            region,
            startingDate,
            endingDate
        });
        res.status(201).json(newAdvertisement);
    } catch (error) {
        res.status(400).json({
            error: error.message,
            message: "Error Create Advertisement: " + error.message,
        });
    }
};

// PUT update Advertisement 
export const UpdateAdvertisement = async (req, res) => {
    const { id } = req.params;
    const {
        title, description, companyId, n_project, sector, city, region,
        startingDate, endingDate, workingDays, adresseIntervention,
        interlocuteur, techniciansId, statut, closingDate , contractType
    } = req.body;

    try {
        const advertisement = await Advertisement.findByPk(id);
        if (!advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }

        await advertisement.update({
            title,
            description,
            companyId,
            n_project,
            sector,
            city,
            region,
            startingDate,
            endingDate,
            workingDays,
            adresseIntervention,
            interlocuteur,
            techniciansId,
            statut,
            closingDate,
            contractType
        });

        res.status(200).json({ message: "Advertisement updated successfully", advertisement });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error updating Advertisement: " + error.message,
        });
    }
};


// DELETE an Advertisement
export const DeleteAdvertisement = async (req, res) => {
    const { id } = req.params;
    try {
        const advertisement = await Advertisement.findByPk(id);
        if (!advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }
        await Advertisement.destroy({ where: { id } });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error delete-Advertisement " + error.message,
        });
    }
};


