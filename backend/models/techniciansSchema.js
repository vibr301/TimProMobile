import sequelize from "../config/database_sequelize.js";
import { DataTypes } from "@sequelize/core";


const Technicians = sequelize.define(
    "Technicians",
    {

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        surname: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        codePostal: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        titre: { // Technicien , ingénieur ...
            type: DataTypes.STRING,
            allowNull: true,
        },
        cvUrl: {
            type: DataTypes.STRING,
            allowNull: true
        },
        hasDrivingLicense: {
            type: DataTypes.STRING,
            allowNull: true
        },
        drivingLicenseProofUrl: {
            type: DataTypes.STRING,
            allowNull: true // Justificatif optionnel
        },
        hasCaces: {
            type: DataTypes.STRING,
            allowNull: true
        },
        cacesProofUrl: {
            type: DataTypes.STRING,
            allowNull: true // Justificatif optionnel
        },
        englishLevel: {
            type: DataTypes.STRING,
            allowNull: true // Exemple : "Débutant", "Intermédiaire", "Avancé"
        },
        englishProofUrl: {
            type: DataTypes.STRING,
            allowNull: true // Justificatif optionnel
        },
        diplomaHighest: {
            type: DataTypes.STRING,
            allowNull: true // Exemple : "Master", "Licence", etc.
        },
        diplomaProofUrl: {
            type: DataTypes.STRING,
            allowNull: true // Justificatif optionnel
        },
        mobility: {
            type: DataTypes.BOOLEAN,
            allowNull: true // Indique si l'utilisateur est mobile
        },
        mobilityTravel: {
            type: DataTypes.INTEGER,
            allowNull: true // Indique si l'utilisateur est mobile pour les déplacements
        },
        isHandicapped: {
            type: DataTypes.BOOLEAN,
            allowNull: true // Indique si l'utilisateur est handicapé
        },
        handicapDetails: {
            type: DataTypes.STRING,
            allowNull: true // Détails sur le handicap
        },
        t4sId: {
            type: DataTypes.STRING,
            allowNull: true
        },
        state: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "non existent", // État par défaut
        },
    },
    {
        tableName: "technicians",
        timestamps: false,
    }
);


export default Technicians;