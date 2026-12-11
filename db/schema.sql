DROP TABLE IF EXISTS work_images;
DROP TABLE IF EXISTS experience_roles;
DROP TABLE IF EXISTS works;
DROP TABLE IF EXISTS stack;
DROP TABLE IF EXISTS experience;
DROP TABLE IF EXISTS education;

CREATE TABLE works (
    id INTEGER PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('website', 'graphic')),
    url TEXT,
    url_text TEXT,
    position INTEGER NOT NULL DEFAULT 0,
    year_start INTEGER,
    year_end INTEGER
);

CREATE TABLE work_images (
    id INTEGER PRIMARY KEY,
    work_id INTEGER NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    path TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX work_images_work_id ON work_images (work_id);

CREATE TABLE stack (
    id INTEGER PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('front-end', 'back-end', 'database', 'CMS', 'tool', 'design')),
    title TEXT NOT NULL
);

CREATE TABLE experience (
    id INTEGER PRIMARY KEY,
    organization TEXT NOT NULL,
    description TEXT,
    location TEXT,
    year_start INTEGER NOT NULL,
    year_end INTEGER
);

-- i ruoli di ogni esperienza (es. "Front-end developer"), come work_images per works
CREATE TABLE experience_roles (
    id INTEGER PRIMARY KEY,
    experience_id INTEGER NOT NULL REFERENCES experience(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX experience_roles_experience_id ON experience_roles (experience_id);


CREATE TABLE education (
    id INTEGER PRIMARY KEY,
    organization TEXT NOT NULL,
    focus TEXT,
    description TEXT,
    location TEXT,
    year_start INTEGER NOT NULL,
    year_end INTEGER
);
