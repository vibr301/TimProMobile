-- Supprime toutes les tables existantes si elles existent
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS advertisements CASCADE;
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS technicians CASCADE;

-- Table Technicians
CREATE TABLE technicians (
                             id SERIAL PRIMARY KEY,
                             name VARCHAR(255) NOT NULL,
                             firstname VARCHAR(255) NOT NULL,
                             email VARCHAR(255) NOT NULL UNIQUE,
                             password VARCHAR(255) NOT NULL,
                             city VARCHAR(255) NOT NULL,
                             region VARCHAR(255) NOT NULL,
                             titre VARCHAR(255) NOT NULL,
                             cvUrl VARCHAR(255) NOT NULL,
                             hasDrivingLicense BOOLEAN NOT NULL,
                             englishLevel VARCHAR(255) NOT NULL,
                             englishProofUrl VARCHAR(255),
                             mobility BOOLEAN NOT NULL,
                             diplomaHighest VARCHAR(255) NOT NULL,
                             diplomaProofUrl VARCHAR(255)
);

-- Table Companies
CREATE TABLE companies (
                           id SERIAL PRIMARY KEY,
                           name VARCHAR(255) NOT NULL,
                           password VARCHAR(255) NOT NULL,
                           email VARCHAR(255) NOT NULL UNIQUE,
                           city VARCHAR(255) NOT NULL,
                           region VARCHAR(255) NOT NULL
);

-- Table Advertisements
CREATE TABLE advertisements (
                                id SERIAL PRIMARY KEY,
                                n_project INTEGER,
                                title VARCHAR(255) NOT NULL,
                                description VARCHAR(255) NOT NULL,
                                contractType VARCHAR(255),
                                sector VARCHAR(255),
                                city VARCHAR(255) NOT NULL,
                                region VARCHAR(255),
                                companyId INTEGER REFERENCES companies(id) ON DELETE SET NULL ON UPDATE CASCADE,
                                createdDate TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                                startingDate TIMESTAMP WITH TIME ZONE,
                                endingDate TIMESTAMP WITH TIME ZONE,
                                adresseIntervention VARCHAR(255),
                                interlocuteur VARCHAR(255),
                                techniciansId INTEGER[],
                                statut BOOLEAN NOT NULL DEFAULT false,
                                closingDate TIMESTAMP WITH TIME ZONE
);

-- Table Applications
CREATE TABLE applications (
                              id SERIAL PRIMARY KEY,
                              applicantId INTEGER NOT NULL REFERENCES technicians(id) ON DELETE CASCADE ON UPDATE CASCADE,
                              jobId INTEGER NOT NULL REFERENCES advertisements(id) ON DELETE CASCADE ON UPDATE CASCADE,
                              applicationDate TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
