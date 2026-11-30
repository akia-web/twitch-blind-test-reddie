/*
  Warnings:

  - The primary key for the `ChristmasEvent` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `ChristmasEvent` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "ChristmasEvent" DROP CONSTRAINT "ChristmasEvent_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "ChristmasEvent_pkey" PRIMARY KEY ("id");
