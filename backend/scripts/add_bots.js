
import { sequelize, User, Profile } from '../models/index.js';
import bcrypt from 'bcrypt';

const CITIES = [
    "Paris, France", "Lyon, France", "Marseille, France", "Toulouse, France",
    "Nice, France", "Nantes, France", "Strasbourg, France", "Montpellier, France",
    "Bordeaux, France", "Lille, France", "Rennes, France", "Grenoble, France"
];

const ROLES = [
    { title: "Pentester", skills: "Pentesting, Python, Linux, Kali, Wireshark", bio: "Expert en Pentesting et audit de sécurité." },
    { title: "Analyste SOC", skills: "SIEM, Splunk, EDR, Incident Response", bio: "Analyste SOC niveau 2, gestion d'incidents." },
    { title: "DevOps", skills: "Docker, Kubernetes, Terraform, AWS", bio: "Ingénieur DevOps spécialisé sécurité Cloud." },
    { title: "Développeur", skills: "React, Node.js, Secure Coding", bio: "Développeur Full Stack focus sécurité." },
    { title: "Réseaux", skills: "Cisco, CCNA, Firewall, VPN", bio: "Administrateur Réseaux & Systèmes confirmé." }
];

const NAMES = [
    "Lucas", "Thomas", "Maxime", "Leo", "Paul", "Hugo", "Arthur", "Nathan",
    "Emma", "Jade", "Louise", "Alice", "Chloé", "Léa", "Manon", "Julie"
];

const LAST_NAMES = [
    "Martin", "Bernard", "Thomas", "Petit", "Robert", "Richard", "Durand", "Dubois",
    "Moreau", "Laurent", "Simon", "Michel", "Lefebvre", "Leroy", "Roux", "David"
];

const addBots = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        const password = await bcrypt.hash('password123', 10);
        const bots = [];

        console.log('🤖 Generating 50 bots...');

        for (let i = 0; i < 50; i++) {
            // Pick Random Attributes
            const firstName = NAMES[Math.floor(Math.random() * NAMES.length)];
            const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
            const city = CITIES[Math.floor(Math.random() * CITIES.length)];
            const role = ROLES[Math.floor(Math.random() * ROLES.length)];

            // 1. Create User
            // Add random suffix to ensure uniqueness of username
            const uniqueSuffix = Math.floor(Math.random() * 10000);
            const user = await User.create({
                username: `${firstName} ${lastName} ${uniqueSuffix}`,
                email: `bot${Date.now()}_${i}@timpro.com`,
                password: password,
                role: 'client'
            });

            // 2. Create Profile
            // Display name remains clean
            await Profile.create({
                userId: user.id,
                full_name: `${firstName} ${lastName}`,
                location: city,
                bio: role.bio,
                skills: role.skills,
                availability: 'Immédiate',
                phone: '0600000000'
            });

            console.log(`+ Created ${firstName} ${lastName} (${role.title} à ${city})`);
        }

        console.log('🎉 50 Bots added successfully!');
        process.exit(0);

    } catch (e) {
        console.error('❌ Error:', e);
        process.exit(1);
    }
};

addBots();
