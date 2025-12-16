import sequelize from "../config/database_sequelize.js";

//  Importe d'abord les modèles sans établir de relations
import Application from "./applicationSchema.js";
import Company from "./companySchema.js";
import Technicians from "./techniciansSchema.js";
import Advertisement from "./advertisementSchema.js";
import User from "./userSchema.js";
import Profile from "./profileSchema.js";
import Match from "./matchSchema.js";

// Afficher les modèles chargés
console.log("📌 Modèles chargés :", { Application, Advertisement, Company, Technicians, User, Profile, Match });

// Définis les relations SEULEMENT APRÈS que tous les modèles sont chargés
Application.belongsTo(Technicians, { foreignKey: "applicantId", as: "applicant" });
Technicians.hasMany(Application, { foreignKey: "applicantId", as: "applications" });

Application.belongsTo(Advertisement, { foreignKey: "jobId", as: "job" });
Advertisement.hasMany(Application, { foreignKey: "jobId", as: "applications" });

Advertisement.belongsTo(Company, { foreignKey: "companyId", as: "company" });
Company.hasMany(Advertisement, { foreignKey: "companyId", as: "advertisements" });

// Relations pour timpro-like
Profile.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasOne(Profile, { foreignKey: "userId", as: "profile" });

Match.belongsTo(User, { foreignKey: "entrepriseId", as: "entreprise" });
Match.belongsTo(User, { foreignKey: "clientId", as: "client" });
// On définit les belongsTo sur Match (entreprise/client).
// Les associations inverses `hasMany` ne sont pas nécessaires
// et provoquent des conflits lorsque plusieurs BelongsTo
// vers le même modèle existent. Les requêtes peuvent utiliser
// `include: [{ model: User, as: 'entreprise' }]` ou similaire.

export { sequelize, Application, Technicians, Advertisement, Company, User, Profile, Match };
