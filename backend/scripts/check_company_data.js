
import { sequelize, Company, Advertisement, Match } from '../models/index.js';

const checkCompanyData = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        const companies = await Company.findAll({
            include: [
                { model: Advertisement, as: 'advertisements' }
            ]
        });

        console.log(`Found ${companies.length} companies.`);

        for (const company of companies) {
            const adsCount = await Advertisement.count({ where: { companyId: company.id } });
            // Match model uses 'entrepriseId' as foreign key for company
            const matchesCount = await Match.count({ where: { entrepriseId: company.id } });

            console.log(`🏢 Company: ${company.name} (ID: ${company.id}, Email: ${company.email})`);
            console.log(`   - Ads: ${adsCount}`);
            console.log(`   - Matches: ${matchesCount}`);
        }

        process.exit(0);

    } catch (e) {
        console.error('❌ Error:', e);
        process.exit(1);
    }
};

checkCompanyData();
