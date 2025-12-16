import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import People from "../models/techniciansSchema.js";
import post_agent from "../utils/t4s_requests.js";

/**
 * Hashes a password using bcrypt.
 * @param {string} password - The password to hash.
 * @returns {Promise<string>} A promise that resolves to the hashed password.
 */
async function hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

/**
 * Tcheck the validity of thz password with a regex
 * @param password
 * @returns {boolean}
 */
function validatePassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@$!#%*?&]{8,}$/;
    return passwordRegex.test(password);
}

/**
 * Password verification with bcrypt
 */
async function checkPassword(inputPassword, hashedPassword) {
    return await bcrypt.compare(inputPassword, hashedPassword);
}

/**
 * Email verification , can not create an account with an already used email address
 * @param email
 * @returns {Promise<boolean>}
 */
async function checkEmail(email) {
    try {
        const user = await People.findOne({
            where: { email: email },
        });
        return !!user;
    } catch (error) {
        console.log(error);
    }
}

export const GetAllUsers = async (req, res) => {
    try {
        const users = await People.findAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};

export const RegisterPeople = async (req, res) => {
    const { name, firstname,  email, password  } = req.body;

    if (await checkEmail(email)) {
        return res.status(400).json({
            message: "Error: email already used",
        });
    }
    // Dans votre méthode RegisterPeople
    if (!validatePassword(password)) {
        return res.status(400).json({
            message: "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.",
        });
    }

    try {
        const hashedPassword = await hashPassword(password);
        //fonction check existence
        const t4sId = await post_agent(name, firstname, email);
        console.log("\n\nt4sId  ", t4sId);
        const newUser = await People.create({
            state:"non existent",
            name,    
            surname: firstname,
            email,
            password: hashedPassword,
            t4sId,
        });
        res.status(201).json({
            message: "Utilisateur créé avec succès",
            user: newUser,
        });
    } catch (error) {
        res.status(400).json({
            error: error.message,
            message: "Error technicien register: " + error.message,
        });
    }
};

export const UpdatePeople = async (req, res) => {
    const id = req.params.id;
    console.log("id reçu pour mise à jour:", id);
    console.log('📦 Données reçues dans req.body:', req.body);

    try {
        const test_user = await People.findByPk(id);

        if (!test_user) {
            console.log("Utilisateur non trouvé");
            return res.status(404).json({
                error: "Utilisateur non trouvé",
                message: "Error updating: Utilisateur non trouvé"
            });
        }

        const {
            email,
            firstname,
            name,
            codePostal,
            hasDrivingLicense,
            hasCaces,
            englishLevel,
            diplomaHighest,
            mobility,
            mobilityTravel,
            isHandicapped,
            handicapDetails,
            cacesProofUrl,
            englishProofUrl,
            diplomaProofUrl,
            drivingLicenseProofUrl,
            state,
            t4sId
        } = req.body;

        const updatedPeople = await People.update(
            {
                email,
                surname: firstname,
                name,
                codePostal,
                hasDrivingLicense,
                hasCaces,
                englishLevel,
                diplomaHighest,
                mobility,
                mobilityTravel,
                isHandicapped,
                handicapDetails,
                cacesProofUrl,
                englishProofUrl,
                diplomaProofUrl,
                drivingLicenseProofUrl,
                state,
                t4sId
            },
            { where: { id: id } }
        );

        res.json({
            message: "Mise à jour réussie",
            data: updatedPeople
        });

    } catch (error) {
        console.error("Erreur dans UpdatePeople:", error);
        res.status(500).json({
            error: error.message,
            message: "Error updating: " + error.message,
    });
    }
};


const SECRET_KEY = process.env.JWT_SECRET;

export const LoginPeople = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await People.findOne({ where: { email } });

        if (!user || !(await checkPassword(password, user.password))) {
            return res.status(401).json({
                error: "Utilisateur ou mot de passe incorrect",
                message: "Utilisateur ou mot de passe incorrect",
            });
        }
        const token = jwt.sign({ id: user.id, email: user.email, state: user.state }, SECRET_KEY, {
            expiresIn: "1h",
        });

        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;
        userWithoutPassword.userType = "people";
        res.json({ token, user: userWithoutPassword });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};

export const GetPeopleById = async (req, res) => {
    const id = req.params.id;
    try {
        const user = await People.findByPk(id);
        if (!user) {
            return res.status(404).json({
                error: "Utilisateur non trouvé",
                message: "Error: Utilisateur non trouvé",
            });
        }
        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;
        res.json(userWithoutPassword);
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};

export const DeletePeopleById = async (req, res) => {
    const id = req.params.id;
    try {
        const user = await People.findByPk(id);
        if (!user) {
            return res.status(404).json({
                error: "Utilisateur non trouvé",
                message: "Utilisateur non trouvé",
            });
        }
        await user.destroy();
        res.json({ message: "Utilisateur supprimé avec succès" });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};

export const UpdateAdminById = async (req, res) => {
    const id = req.params.id;
    try {
        const user = await People.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: "Utilisateur non trouvé" });
        }
        await user.update({ admin: true });
        res.json({
            message: "Utilisateur administrateur mis à jour avec succès",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Error: " + error.message,
        });
    }
};
