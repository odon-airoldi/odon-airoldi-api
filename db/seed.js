// i dati da inserire nel database
import { works, stack, experience, education } from "./data.js";

// libreria per usare SQLite da Node
import Database from "better-sqlite3";

// modulo Node per lettura file (schema.sql)
import fs from "node:fs";

// apre il database e lo crea se il file non esiste ancora
const db = new Database("db/portfolio.sqlite");

// attiva il controllo delle chiavi esterne (in SQLite è spento di default)
db.pragma("foreign_keys = ON");

// legge schema.sql come testo
const schema = fs.readFileSync("db/schema.sql", "utf8");

// esegue tutti i comandi SQL dello schema: elimina e ricrea le tabelle
db.exec(schema);


// query preparata: scritta una volta e riusata per ogni lavoro.
// @slug, @title… sono segnaposto, sostituiti in modo sicuro con le proprietà dell'oggetto passato a run()
const insertWork = db.prepare(`
    INSERT INTO works (slug, title, type, description, url, url_text, position, year_start, year_end)
    VALUES (@slug, @title, @type, @description, @url, @url_text, @position, @year_start, @year_end)
`);

const insertImage = db.prepare(`
    INSERT INTO work_images (work_id, path, position)
    VALUES (@work_id, @path, @position)
`);

const insertStack = db.prepare(`
    INSERT INTO stack (type, title)
    VALUES (@type, @title)
`);

const insertExperience = db.prepare(`
    INSERT INTO experience (organization, description, location, year_start, year_end)
    VALUES (@organization, @description, @location, @year_start, @year_end)
`);

const insertExperienceRole = db.prepare(`
    INSERT INTO experience_roles (experience_id, title, position)
    VALUES (@experience_id, @title, @position)
`);

const insertEducation = db.prepare(`
    INSERT INTO education (organization, focus, description, location, year_start, year_end)
    VALUES (@organization, @focus, @description, @location, @year_start, @year_end)
`);

// focus/description/location ?? null: se la proprietà manca, inserisce NULL (better-sqlite3 dà errore sui segnaposto mancanti)
const toRow = (item) => ({
    ...item,
    focus: item.focus ?? null,
    description: item.description ?? null,
    location: item.location ?? null
});

// transazione: gli inserimenti vanno a buon fine tutti insieme, oppure nessuno
const insertAll = db.transaction(() => {
    // per ogni lavoro esegue la query con i suoi dati (le proprietà in più, come id, sono ignorate)
    works.forEach((w) => {
        const result = insertWork.run(w);
        const workId = result.lastInsertRowid;

        w.images?.forEach((image, i) => {
            insertImage.run({
                work_id: workId,
                path: image,
                position: i + 1
            });
        });

    });

    stack.forEach((s) => insertStack.run(s));
    // come per works e work_images: prima l'esperienza, poi i suoi ruoli con l'id appena creato
    experience.forEach((e) => {
        const experienceId = insertExperience.run(toRow(e)).lastInsertRowid;

        e.roles?.forEach((role, i) => {
            insertExperienceRole.run({
                experience_id: experienceId,
                title: role,
                position: i + 1
            });
        });
    });
    education.forEach((e) => insertEducation.run(toRow(e)));
});

// esegue la transazione
insertAll();

// conta le righe davvero inserite nel database.
// AS total dà un nome alla colonna, get() restituisce la riga come oggetto ({ total: 14 }), .total ne legge il valore
const worksCount = db.prepare("SELECT COUNT(*) AS total FROM works").get().total;
const imagesCount = db.prepare("SELECT COUNT(*) AS total FROM work_images").get().total;
const stackCount = db.prepare("SELECT COUNT(*) AS total FROM stack").get().total;
const experienceCount = db.prepare("SELECT COUNT(*) AS total FROM experience").get().total;
const rolesCount = db.prepare("SELECT COUNT(*) AS total FROM experience_roles").get().total;
const educationCount = db.prepare("SELECT COUNT(*) AS total FROM education").get().total;

console.log(`DB creato, inseriti ${worksCount} works, ${imagesCount} images, ${stackCount} stack, ${experienceCount} experience (${rolesCount} roles) e ${educationCount} education`);

// chiude il collegamento al database
db.close();
