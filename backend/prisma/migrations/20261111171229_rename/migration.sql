/*
  Warnings:

  - You are about to drop the column `slug` on the `search` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "search_slug_key";

-- AlterTable
ALTER TABLE "search" DROP COLUMN "slug";
