-- Additive only: new nullable columns, one new enum, one new index.
-- Existing Appointment rows are untouched (new columns are NULL for them).

-- CreateEnum
CREATE TYPE "SessionType" AS ENUM ('ONLINE', 'IN_PERSON');

-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "age" INTEGER,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "language" TEXT,
ADD COLUMN     "sessionType" "SessionType";

-- CreateIndex
CREATE INDEX "Appointment_email_createdAt_idx" ON "Appointment"("email", "createdAt");
