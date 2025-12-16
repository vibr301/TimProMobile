
import { sequelize, User, Profile, Advertisement, Match } from '../models/index.js';

const seedActivity = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        // 1. Get Entreprises
        const entreprises = await User.findAll({
            where: { role: ['entreprise', 'recruiter', 'company'] }
        });

        console.log(`Found ${entreprises.length} 'entreprise' users.`);

        // 2. Get Clients (for matching)
        const clients = await User.findAll({ where: { role: 'client' } });
        if (clients.length === 0) {
            console.log('❌ No clients found to match with.');
            process.exit(1);
        }

        // 3. Generate Data
        for (const ent of entreprises) {
            console.log(`Processing ${ent.username} (ID: ${ent.id})...`);

            // Check existing Ads
            const adsCount = await Advertisement.count({ where: { companyId: ent.id } });
            if (adsCount === 0) {
                console.log(`   - Creating Ads...`);
                await Advertisement.bulkCreate([
                    {
                        title: "Développeur Full Stack",
                        description: "Nous recherchons un expert React/Node.",
                        city: "Paris, France",
                        companyId: ent.id,
                        createdDate: new Date()
                    },
                    {
                        title: "Pentester Senior",
                        description: "Audit de sécurité et tests d'intrusion.",
                        city: "Lyon, France",
                        companyId: ent.id,
                        createdDate: new Date()
                    },
                    {
                        title: "DevOps Engineer",
                        description: "Kubernetes, Docker et AWS.",
                        city: "Remote",
                        companyId: ent.id,
                        createdDate: new Date()
                    }
                ]);
            }

            // Check existing Matches
            const matchesCount = await Match.count({ where: { entrepriseId: ent.id } });
            if (matchesCount < 3) {
                console.log(`   - Creating Matches...`);
                // Pick 3 random clients
                for (let k = 0; k < 3; k++) {
                    const randomClient = clients[Math.floor(Math.random() * clients.length)];
                    try {
                        await Match.create({
                            entrepriseId: ent.id,
                            clientId: randomClient.id,
                            status: 'pending'
                        });
                    } catch (err) {
                        // Ignore unique constraint errors
                    }
                }
            }
        }

        console.log('🎉 Activity seeded successfully!');
        process.exit(0);

    } catch (e) {
        console.error('❌ Error:', e);
        process.exit(1);
    }
};

seedActivity();
