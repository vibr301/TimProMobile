
import { sequelize, User, Profile } from '../models/index.js';

const checkData = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        const users = await User.count({ where: { role: 'client' } });
        console.log(`Users with role client: ${users}`);

        const profiles = await Profile.count();
        console.log(`Total Profiles: ${profiles}`);

        const profileSample = await Profile.findOne({
            include: [{ model: User, as: 'user', where: { role: 'client' } }]
        });

        if (profileSample) {
            console.log('Sample Profile:', JSON.stringify(profileSample.toJSON(), null, 2));
        } else {
            console.log('❌ No profiles found with associated client user!');
        }

        process.exit(0);

    } catch (e) {
        console.error('❌ Error:', e);
        process.exit(1);
    }
};

checkData();
