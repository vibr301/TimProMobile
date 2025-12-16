import { DataTypes, Model } from '@sequelize/core';
import sequelize from '../config/database_sequelize.js';

class Match extends Model {}

Match.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    entrepriseId: { type: DataTypes.INTEGER, allowNull: false },
    clientId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pending' },
}, {
    sequelize,
    modelName: 'Match',
    tableName: 'matches',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [ { unique: true, fields: ['entrepriseId','clientId'] } ]
});

export default Match;
