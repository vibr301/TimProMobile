export function generateProfiles(count = 20) {
  const base = [
    {
      id: 1,
      name: "Alice Martin",
      company: "InnovaTech",
      industry: "Informatique",
      location: "Paris, France",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=60",
      description: "Développeuse full-stack spécialisée React + Node. Disponible pour des missions front et API.",
      budget: "40k-55k €",
      rating: 4.7,
      experience: "5 ans d'expérience",
      projectDeadline: "2 semaines",
      email: "alice.martin@example.com",
      phone: "+33 6 11 22 33 44",
      cv: {
        education: "Master Info, Université Paris",
        previousProjects: 12,
        teamSize: 5,
        skills: ["React", "Node.js", "TypeScript", "Postgres"]
      }
    },
    {
      id: 2,
      name: "Bob Durand",
      company: "SecureIT",
      industry: "Cybersécurité",
      location: "Lyon, France",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=60",
      description: "Analyste sécurité et SOC engineer. Expertise détection et réponse aux incidents.",
      budget: "50k-70k €",
      rating: 4.8,
      experience: "7 ans d'expérience",
      projectDeadline: "1 mois",
      email: "bob.durand@example.com",
      phone: "+33 6 22 33 44 55",
      cv: {
        education: "Ingénieur sécurité, INSA",
        previousProjects: 20,
        teamSize: 8,
        skills: ["SIEM", "Splunk", "Firewall", "Pentest"]
      }
    },
    {
      id: 3,
      name: "Charlie Lopez",
      company: "CloudNative",
      industry: "Cloud",
      location: "Toulouse, France",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=60",
      description: "Architecte cloud (AWS) – migrations, infra as code et optimisation coûts.",
      budget: "700€/jour",
      rating: 4.6,
      experience: "10 ans d'expérience",
      projectDeadline: "3 mois",
      email: "charlie.lopez@example.com",
      phone: "+33 6 33 44 55 66",
      cv: {
        education: "Master Cloud Computing",
        previousProjects: 30,
        teamSize: 12,
        skills: ["AWS", "Terraform", "Kubernetes", "CI/CD"]
      }
    },
    {
      id: 4,
      name: "Diane Petit",
      company: "NetWorks",
      industry: "Réseaux & Infrastructure",
      location: "Marseille, France",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=60",
      description: "Ingénieure réseaux (LAN/WAN) – conception et optimisation d'infrastructure.",
      budget: "45k-55k €",
      rating: 4.5,
      experience: "6 ans d'expérience",
      projectDeadline: "1 mois",
      email: "diane.petit@example.com",
      phone: "+33 6 44 55 66 77",
      cv: {
        education: "Bac+5 Réseaux",
        previousProjects: 8,
        teamSize: 6,
        skills: ["Cisco", "Juniper", "VPN", "Firewall"]
      }
    },
    {
      id: 5,
      name: "Emilie Laurent",
      company: "DataSense",
      industry: "Data & IA",
      location: "Lille, France",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800&q=60",
      description: "Data scientist / ML engineer – pipelines, feature engineering, production ML.",
      budget: "60k-80k €",
      rating: 4.9,
      experience: "4 ans d'expérience",
      projectDeadline: "2 semaines",
      email: "emilie.laurent@example.com",
      phone: "+33 6 55 66 77 88",
      cv: {
        education: "Master Data Science",
        previousProjects: 10,
        teamSize: 4,
        skills: ["Python", "scikit-learn", "TensorFlow", "ETL"]
      }
    },
    {
      id: 6,
      name: "Franck Leroy",
      company: "MobileCraft",
      industry: "Mobile",
      location: "Bordeaux, France",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800&q=60",
      description: "Dev mobile iOS/Android – applications fintech et product design.",
      budget: "55k-70k €",
      rating: 4.4,
      experience: "8 ans d'expérience",
      projectDeadline: "1 mois",
      email: "franck.leroy@example.com",
      phone: "+33 6 66 77 88 99",
      cv: {
        education: "Master Informatique",
        previousProjects: 15,
        teamSize: 6,
        skills: ["React Native", "Swift", "Kotlin", "CI/CD"]
      }
    },
    {
      id: 7,
      name: "Géraldine Roux",
      company: "UXFactory",
      industry: "Design",
      location: "Nice, France",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=60",
      description: "Designer UX/UI senior, prototypage rapide et tests utilisateurs.",
      budget: "40k-50k €",
      rating: 4.6,
      experience: "6 ans d'expérience",
      projectDeadline: "3 semaines",
      email: "geraldine.roux@example.com",
      phone: "+33 6 77 88 99 00",
      cv: {
        education: "Master Design",
        previousProjects: 18,
        teamSize: 5,
        skills: ["Figma", "Sketch", "User Research"]
      }
    },
    {
      id: 8,
      name: "Hugo Martin",
      company: "IoT Solutions",
      industry: "IoT",
      location: "Nantes, France",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=60",
      description: "Ingénieur IoT et embarqué – firmware, optimisation basse consommation.",
      budget: "50k-65k €",
      rating: 4.3,
      experience: "7 ans d'expérience",
      projectDeadline: "2 mois",
      email: "hugo.martin@example.com",
      phone: "+33 6 88 99 00 11",
      cv: {
        education: "Ingénieur Électronique",
        previousProjects: 9,
        teamSize: 4,
        skills: ["C", "RTOS", "Bluetooth", "LoRa"]
      }
    },
    {
      id: 9,
      name: "Isabelle Moreau",
      company: "FinTech Lab",
      industry: "Finance",
      location: "Paris, France",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=60",
      description: "Product manager fintech, intégration API bancaires et conformité PSD2.",
      budget: "70k-90k €",
      rating: 4.8,
      experience: "9 ans d'expérience",
      projectDeadline: "1 mois",
      email: "isabelle.moreau@example.com",
      phone: "+33 6 99 00 11 22",
      cv: {
        education: "Master Gestion & Finance",
        previousProjects: 22,
        teamSize: 10,
        skills: ["Product", "API", "Agile"]
      }
    },
    {
      id: 10,
      name: "Jules Bernard",
      company: "AutomationLab",
      industry: "DevOps",
      location: "Rennes, France",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=60",
      description: "DevOps / SRE. Automatisation, monitoring, scalabilité Cloud.",
      budget: "55k-75k €",
      rating: 4.6,
      experience: "8 ans d'expérience",
      projectDeadline: "4 semaines",
      email: "jules.bernard@example.com",
      phone: "+33 6 10 20 30 40",
      cv: {
        education: "Master Systèmes",
        previousProjects: 14,
        teamSize: 8,
        skills: ["Docker", "Kubernetes", "Terraform", "Prometheus"]
      }
    }
  ];

  if (count <= base.length) return base.slice(0, count);

  const result = [...base];
  let nextId = base.length + 1;
  while (result.length < count) {
    const item = { ...base[(result.length) % base.length] };
    item.id = nextId++;
    item.name = `${item.name.split(' ')[0]} ${item.id}`;
    result.push(item);
  }
  return result;
}