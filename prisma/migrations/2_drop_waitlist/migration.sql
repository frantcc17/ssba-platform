-- La tabla waitlist (y su vista waitlist_stats) son de otro proyecto que compartía
-- esta base de datos; se borran a petición del propietario (2026-10-09).
-- Sin CASCADE: si algo más dependiera de ellas, la migración falla en vez de borrarlo.
DROP VIEW IF EXISTS waitlist_stats;
DROP TABLE IF EXISTS waitlist;
