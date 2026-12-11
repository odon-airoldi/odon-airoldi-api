import { Router } from "express";
// connessione al database in sola lettura
import db from "../db.js";

// raccoglie le rotte dello stack; in app.js è collegato a /api/stack
const router = Router();

// GET /api/stack: tutte le tecnologie, nell'ordine in cui sono in data.js (per id).
// id non viene inviato: il front-end non ne ha bisogno, come per i works
router.get("/", (req, res) => {
    const stack = db.prepare(`
        SELECT type, title
        FROM stack
        ORDER BY id
    `).all();

    res.json(stack);
});

export default router;
