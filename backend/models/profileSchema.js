import { DataTypes, Model } from '@sequelize/core';
import sequelize from '../config/database_sequelize.js';

class Profile extends Model {}

Profile.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    full_name: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    location: { type: DataTypes.STRING },
    bio: { type: DataTypes.TEXT },
    skills: { type: DataTypes.TEXT },
    experience: { type: DataTypes.TEXT },
    availability: { type: DataTypes.STRING },
}, {
    sequelize,
    modelName: 'Profile',
    tableName: 'profiles',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

export default Profile;
