jimport sequelize from "../config/database_sequelize.js";
import { DataTypes } from "@sequelize/core";

const AdminUser = sequelize.define(
    "AdminUser",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        surname: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastname: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.STRING,
            defaultValue: "admin", // permet de décliner plus tard si plusieurs rôles d’admin
        },
        isSuperAdmin: {
            type: DataTypes.BOOLEAN,
            defaultValue: false, // pour une gestion des permissions plus fine
        },
    },
    {
        tableName: "admins",
        timestamps: false,
    }
);

export default AdminUser;
