import { sequelize, Technicians, Company, Advertisement, Application } from '../models/index.js';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';

const seedDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database.');

        // Sync database (ensure tables exist)
        await sequelize.sync();

        // Check if data exists
        const technicianCount = await Technicians.count();
        const companyCount = await Company.count();

        if (technicianCount > 0 || companyCount > 0) {
            console.log('⚠️ Database already seeded. Skipping...');
            process.exit(0);
        }

        console.log('🌱 Seeding database...');

        const technicians = [];
        const companies = [];
        const advertisements = [];

        // Create Technicians
        for (let i = 0; i < 10; i++) {
            const password = await bcrypt.hash('password123', 10);
            technicians.push({
                name: faker.person.firstName(),
                surname: faker.person.lastName(),
                email: faker.internet.email(),
                password: password,
                // phone: faker.phone.number(), // Not in schema
                // address: faker.location.streetAddress(), // Not in schema
                // city: faker.location.city(), // Not in schema
                codePostal: parseInt(faker.location.zipCode().substring(0, 5)),
                // role: 'technician', // Not in schema
                // isVerified: true, // Not in schema
                state: 'active'
            });
        }
        const createdTechnicians = await Technicians.bulkCreate(technicians);
        console.log(`✅ Created ${createdTechnicians.length} technicians.`);

        // Create Companies
        for (let i = 0; i < 5; i++) {
            const password = await bcrypt.hash('password123', 10);
            companies.push({
                name: faker.company.name(),
                email: faker.internet.email(),
                password: password,
                // phone: faker.phone.number(), // Not in schema
                // address: faker.location.streetAddress(), // Not in schema
                city: faker.location.city(),
                // postalCode: faker.location.zipCode(), // Not in schema
                region: faker.location.state(),
                // siret: faker.string.numeric(14), // Not in schema
                // isVerified: true // Not in schema
            });
        }
        const createdCompanies = await Company.bulkCreate(companies);
        console.log(`✅ Created ${createdCompanies.length} companies.`);

        // Create Advertisements
        for (const company of createdCompanies) {
            for (let i = 0; i < 3; i++) {
                advertisements.push({
                    title: faker.person.jobTitle(),
                    description: faker.lorem.paragraph(),
                    city: faker.location.city(),
                    // salary: faker.finance.amount({ min: 30000, max: 80000, dec: 0 }), // Not in schema
                    companyId: company.id,
                    contractType: faker.helpers.arrayElement(['CDI', 'CDD', 'Freelance']),
                    statut: true // status -> statut (boolean)
                });
            }
        }
        await Advertisement.bulkCreate(advertisements);
        console.log(`✅ Created ${advertisements.length} advertisements.`);

        console.log('🎉 Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
