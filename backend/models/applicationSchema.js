import sequelize from "../config/database_sequelize.js";
import { Model, DataTypes } from "@sequelize/core";

const Application = sequelize.define(
    "Application",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        applicantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        jobId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        applicationDate: {
            type: DataTypes.DATE,
            defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: false,
        },
    },
    {
        tableName: "applications", 
        timestamps: false,
    }
);

export default Application;
