 import sequelize from "../config/database_sequelize.js";
import { DataTypes } from "@sequelize/core";

const Advertisement = sequelize.define(
    "Advertisement",
    {
        // Création des Missions
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        n_project: {    // Correlation avec intradis
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        contractType: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        sector: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        city: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        region: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        companyId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        createdDate: {
            type: DataTypes.DATE,
            defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: false,
        },
        // On Progress - mise en place des détais de la mission
        startingDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        endingDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        workingDays: {
            type: DataTypes.ARRAY(DataTypes.STRING), // Stocke une liste d'options sélectionnées
            allowNull: true,
        }, // exemple : ["Lundi matin", "Mardi après-midi", "Jeudi toute la journée"]
        adresseIntervention: {
            type: DataTypes.STRING,
            allowNull: true,
            // Adresse du lieu d'intervention
        },
        interlocuteur: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        // Plan d'action
        techniciansId: {
            type: DataTypes.ARRAY(DataTypes.INTEGER),
            allowNull: true
        },
        statut: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false,
        },
        closingDate:{   // Possibilitée que les missions s'allonge ou ce mettent a jour en fonction des cas
            // expemple : ending date differente de closing date par ce que il faut attendre x confirmation client et potentielement rouvrir la mission au besoin
            // Closing date correspond a la fermeture / fin definitive d'une mission
            type: DataTypes.DATE,
            allowNull: true,
        },
        requiredSkills: {
            type: DataTypes.ARRAY(DataTypes.STRING), // Stocke une liste d'options sélectionnées
            allowNull: true,
        },
        optionalSkills: {
            type: DataTypes.ARRAY(DataTypes.STRING), // Stocke une liste d'options sélectionnées
            allowNull: true,
        },
        
    },
    {
        tableName: "advertisements",
        timestamps: false,
    }
);
console.log("✅ Modèle Advertisement défini !");
console.log("\n✅ Chargement du modèle Advertisement\n");
export default Advertisement;
