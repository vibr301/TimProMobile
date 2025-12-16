
import { sequelize, Technicians, Company } from '../models/index.js';

const getUsers = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database.');

        const technicians = await Technicians.findAll({ limit: 3 });
        const companies = await Company.findAll({ limit: 3 });

        console.log('\n--- Technicians ---');
        technicians.forEach(t => console.log(`Email: ${t.email}, Password: password123`));

        console.log('\n--- Companies ---');
        companies.forEach(c => console.log(`Email: ${c.email}, Password: password123`));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error fetching users:', error);
        process.exit(1);
    }
};

getUsers();
