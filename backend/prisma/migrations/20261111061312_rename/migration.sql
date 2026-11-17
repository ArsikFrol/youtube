/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `search` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `search` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "search" ADD COLUMN     "slug" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "search_slug_key" ON "search"("slug");
