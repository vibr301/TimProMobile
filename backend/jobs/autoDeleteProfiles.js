import cron from 'node-cron';
import { Op } from '@sequelize/core';
import { Technicians, Company } from '../models/index.js';

// ...même implémentation que la version jumelle...
function getThreshold(years) {
    const d = new Date();
    d.setFullYear(d.getFullYear() - years);
    return d;
}

export const runProfileCleanup = async () => {
    const retentionYears = parseInt(process.env.PROFILE_RETENTION_YEARS || '2', 10);
    const threshold = getThreshold(retentionYears);

    const whereClause = {
        [Op.and]: [
            { createdAt: { [Op.lt]: threshold } },
            { updatedAt: { [Op.lt]: threshold } }
        ]
    };

    const deletedTechnicians = await Technicians.destroy({ where: whereClause });
    const deletedCompanies = await Company.destroy({ where: whereClause });

    console.log(`[AUTO-DELETE] Suppression effectuée: ${deletedTechnicians} techniciens, ${deletedCompanies} entreprises (seuil: ${threshold.toISOString()})`);
    return { deletedTechnicians, deletedCompanies, threshold };
};

export default function initProfileAutoDeletion() {
    cron.schedule('30 2 * * *', () => {
        runProfileCleanup().catch(err => console.error('[AUTO-DELETE] Erreur job:', err));
    });
    console.log('[AUTO-DELETE] Tâche planifiée (tous les jours à 02:30).');
}
