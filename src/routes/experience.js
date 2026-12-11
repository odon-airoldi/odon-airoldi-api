import { Router } from "express";
// connessione al database in sola lettura
import db from "../db.js";

// raccoglie le rotte di experience; in app.js è collegato a /api/experience
const router = Router();

// GET /api/experience: tutte le voci, dalla più recente alla più vecchia, ognuna con i suoi ruoli.
// A parità di anno di fine, conta l'anno di inizio; id non viene inviato
router.get("/", (req, res) => {
    // query 1: le esperienze. id serve per collegarle ai ruoli
    const experience = db.prepare(`
        SELECT id, organization, description, location, year_start, year_end
        FROM experience
        ORDER BY year_end DESC, year_start DESC
    `).all();

    // query 2: tutti i ruoli, nell'ordine di data.js. Due query in tutto, come per works e images
    const roles = db.prepare(`
        SELECT experience_id, title
        FROM experience_roles
        ORDER BY position, id
    `).all();

    // raggruppa i ruoli per esperienza: { "1": [ {experience_id, title}, … ], … }
    const rolesByExperience = Object.groupBy(roles, (role) => role.experience_id);

    // per ogni esperienza: tutti i campi tranne id, più roles come array di stringhe
    const items = experience.map(({ id, ...item }) => ({
        ...item,
        roles: (rolesByExperience[id] ?? []).map((role) => role.title)
    }));

    res.json(items);
});

export default router;
