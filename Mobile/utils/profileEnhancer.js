
// utils/profileEnhancer.js

const BIO_SAMPLES = [
    "Expert en Pentesting et audit de sécurité, passionné par la protection des données.",
    "Administrateur Réseaux & Systèmes qualifié, spécialisé Cisco et Linux.",
    "Développeur Full Stack (React/Node.js) avec une propension pour la sécurité applicative.",
    "Analyste SOC niveau 2, habitué à la gestion d'incidents critiques.",
    "Ingénieur DevOps avec forte expertise en automatisation et sécurité Cloud (AWS/Azure).",
    "Consultant Cybersécurité GRC, certifié ISO 27001, en recherche de mission.",
    "Architecte Réseau Senior, expert en infrastructures haute disponibilité et Firewalls.",
    "Technicien Support Informatique confirmé, bon relationnel et rigoureux.",
    "Ingénieur Sécurité Cloud, spécialiste Kubernetes et conteneurisation.",
    "Responsable Sécurité des Systèmes d'Information (RSSI) de transition.",
    "Ethical Hacker certifié CEH & OSCP, disponible pour audits intrusifs.",
    "Analyste Malware et Reverse Engineering, passionné par la threat intelligence.",
    "Administrateur Base de Données (DBA) avec focus sécurité et chiffrement under-rest.",
    "Développeur SecDevOps, intégrant la sécurité dès la conception (Shift Left).",
    "Consultant en protection des données personnelles (RGPD/DPO)."
];

const SKILL_SAMPLES = [
    "Pentesting, Python, Linux, Kali, Wireshark, Metasploit, Burp Suite",
    "Cisco CCNA, CCNP, VLAN, Firewall, VPN, OSPF, BGP",
    "React, Node.js, Express, MongoDB, JWT, OWASP Top 10",
    "SIEM, Splunk, EDR, Incident Response, Forensics, MITRE ATT&CK",
    "Docker, Kubernetes, Terraform, Ansible, AWS, Azure, GCP",
    "Audit, ISO 27001, RGPD, Analyse de risques, EBIOS",
    "Windows Server, Active Directory, PowerShell, VMWare, Hyper-V",
    "Java, Spring Boot, Microservices, OAuth2, Keycloak",
    "C++, C#, .NET, Secure Coding, Cryptographie, PKI",
    "Bash, Scripting, Automation, CI/CD, GitLab CI"
];

const CITIES = [
    "Paris, France", "Lyon, France", "Marseille, France", "Toulouse, France",
    "Nice, France", "Nantes, France", "Strasbourg, France", "Montpellier, France",
    "Bordeaux, France", "Lille, France", "Rennes, France", "Grenoble, France",
    "Reims, France", "Saint-Étienne, France", "Toulon, France", "Le Havre, France",
    "Dijon, France", "Angers, France", "Nîmes, France", "Villeurbanne, France",
    "Clermont-Ferrand, France", "Le Mans, France", "Aix-en-Provence, France", "Brest, France",
    "Tours, France", "Amiens, France", "Limoges, France", "Annecy, France",
    "Metz, France", "Besançon, France", "Orléans, France"
];

const NAMES = [
    "Thomas Dubois", "Marie Martin", "Lucas Bernard", "Emma Thomas",
    "Hugo Petit", "Lea Robert", "Louis Richard", "Chloe Durand",
    "Alexandre Michel", "Sarah Lefebvre", "Paul Moreau", "Camille Simon",
    "Nicolas Laurent", "Manon Garcia", "Antoine Roux", "Julie David"
];

// Simple deterministic hash function based on string
const simpleHash = (str) => {
    let hash = 0;
    if (!str) return 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
};

export function enrichProfile(profile) {
    if (!profile) return {};

    // Utiliser l'ID comme graine stable (fallback sur random si pas d'ID, mais on devrait toujours en avoir un)
    // IMPORTANT: On priorise userId/user_id car dans HomeScreen c'est un PROFIL (id=profilId, userId=userId)
    // alors que dans MatchesScreen c'est un USER (id=userId). Pour que le hash soit le même, il faut utiliser userId.
    const idSeed = (profile.userId || profile.user_id || profile.id || Math.random()).toString();
    const seedHash = simpleHash(idSeed);

    // Générer un nom si manquant ou générique
    let finalName = profile.username;
    const lowerName = (finalName || "").toLowerCase();

    if (!finalName ||
        finalName === "Candidat" ||
        finalName.length < 3 ||
        lowerName.startsWith("client") ||
        lowerName.startsWith("test") ||
        lowerName.startsWith("user") ||
        lowerName.includes("@")) { // Souvent l'email est utilisé comme username par défaut

        finalName = NAMES[seedHash % NAMES.length];
    }

    // Check if existing data is already "good" (matches our expected lists or is significant)
    // Si le profil a déjà une ville de notre liste (ou une vraie chaine), on garde.
    const hasValidLocation = profile.location && profile.location.length > 3 && profile.location !== "Unknown";
    const hasValidBio = profile.bio && profile.bio.length > 15;
    const hasValidSkills = profile.skills && profile.skills.length > 5;

    const location = hasValidLocation ? profile.location : CITIES[seedHash % CITIES.length];
    const bio = hasValidBio ? profile.bio : BIO_SAMPLES[seedHash % BIO_SAMPLES.length];
    const skills = hasValidSkills ? profile.skills : SKILL_SAMPLES[seedHash % SKILL_SAMPLES.length];

    return {
        ...profile,
        // S'assurer que les champs de base existent et sont consistants
        id: profile.userId || profile.user_id || profile.id, // Normaliser l'ID
        name: finalName, // 'name' est utilisé par SearchScreen
        username: finalName,
        email: profile.email || "candidat@timpro.com",
        location: location,

        // Enrichir avec des données mockées consistantes
        bio: bio,
        skills: skills,
        availability: profile.availability || "Immédiate",

        // Avatar plus joli via ui-avatars, forçant le nouveau nom + couleur déterministe
        image: profile.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(finalName)}&background=random&color=fff&size=256&bold=true&length=2`,
    };
}

export function enrichProfiles(profiles) {
    if (!profiles) return [];
    return profiles.map(enrichProfile);
}
