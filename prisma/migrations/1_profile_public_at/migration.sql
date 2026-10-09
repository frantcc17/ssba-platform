-- IF NOT EXISTS: en producción la columna ya la había creado un `db push` anterior
-- (antes de pasar a migraciones). En una base de datos nueva, la crea.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "profilePublicAt" TIMESTAMP(3);
