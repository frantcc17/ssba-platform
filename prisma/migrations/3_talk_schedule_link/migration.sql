-- Día y enlace de las charlas propuestas en los chapters.
ALTER TABLE "TalkProposal" ADD COLUMN "scheduledAt" TIMESTAMP(3);
ALTER TABLE "TalkProposal" ADD COLUMN "link" TEXT;
