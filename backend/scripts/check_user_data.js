
import { sequelize, User, Match } from '../models/index.js';

const checkUserData = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        // Find users with role 'entreprise' (if that's the role name) or 'recruiter'
        // The script add_bots added 'client'.
        // Let's list all roles just in case.

        const entreprises = await User.findAll({
            where: { role: ['entreprise', 'company', 'recruiter'] }
        });

        console.log(`Found ${entreprises.length} 'entreprise' users in User table.`);

        for (const user of entreprises) {
            const matchesCount = await Match.count({ where: { entrepriseId: user.id } });
            console.log(`👤 User: ${user.username} (ID: ${user.id}, Role: ${user.role})`);
            console.log(`   - Matches (entrepriseId=${user.id}): ${matchesCount}`);
        }

        // Also check if matches exist at all
        const totalMatches = await Match.count();
        console.log(`Total Matches in DB: ${totalMatches}`);

        if (totalMatches > 0) {
            const sampleMatch = await Match.findOne();
            console.log('Sample Match:', JSON.stringify(sampleMatch.toJSON(), null, 2));
        }

        process.exit(0);

    } catch (e) {
        console.error('❌ Error:', e);
        process.exit(1);
    }
};

checkUserData();
