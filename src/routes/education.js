import { Router } from "express";
// connessione al database in sola lettura
import db from "../db.js";

// raccoglie le rotte di education; in app.js è collegato a /api/education
const router = Router();

// GET /api/education: tutte le voci, dalla più recente alla più vecchia.
// A parità di anno di fine, conta l'anno di inizio; id non viene inviato
router.get("/", (req, res) => {
    const education = db.prepare(`
        SELECT organization, focus, description, location, year_start, year_end
        FROM education
        ORDER BY year_end DESC, year_start DESC
    `).all();

    res.json(education);
});

export default router;
