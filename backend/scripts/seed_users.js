import { sequelize, User, Profile } from '../models/index.js';
import bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';

const seedUsers = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database.');

        console.log('🌱 Seeding users and profiles...');

        // Create entreprise users
        for (let i = 0; i < 3; i++) {
            const password = await bcrypt.hash('password123', 10);
            const user = await User.create({
                username: `entreprise${i + 1}`,
                email: `entreprise${i + 1}@timpro.com`,
                password: password,
                role: 'entreprise',
                gender: faker.helpers.arrayElement(['homme', 'femme']),
                age: faker.number.int({ min: 30, max: 60 })
            });
            console.log(`✅ Created entreprise user: ${user.username}`);
        }

        // Create client users with profiles
        for (let i = 0; i < 10; i++) {
            const password = await bcrypt.hash('password123', 10);
            const user = await User.create({
                username: `client${i + 1}`,
                email: `client${i + 1}@timpro.com`,
                password: password,
                role: 'client',
                gender: faker.helpers.arrayElement(['homme', 'femme']),
                age: faker.number.int({ min: 20, max: 50 })
            });

            // Create profile for client
            await Profile.create({
                userId: user.id,
                full_name: `${faker.person.firstName()} ${faker.person.lastName()}`,
                bio: faker.person.bio(),
                location: faker.location.city(),
                skills: faker.helpers.arrayElements([
                    'JavaScript', 'Python', 'React', 'Node.js', 'SQL',
                    'Docker', 'AWS', 'TypeScript', 'MongoDB', 'GraphQL'
                ], 3).join(', '),
                experience: `${faker.number.int({ min: 1, max: 10 })} ans d'expérience`,
                availability: faker.helpers.arrayElement(['Immédiat', 'Dans 1 mois', 'Dans 2 mois']),
                phone: faker.phone.number(),
                email: user.email
            });

            console.log(`✅ Created client user with profile: ${user.username}`);
        }

        console.log('🎉 User seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding users:', error);
        process.exit(1);
    }
};

seedUsers();
