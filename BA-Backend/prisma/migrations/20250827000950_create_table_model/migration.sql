/*
  Warnings:

  - You are about to drop the column `table` on the `Task` table. All the data in the column will be lost.
  - Added the required column `table_name` to the `Task` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Task" DROP COLUMN "table",
ADD COLUMN     "table_name" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "public"."Table" (
    "table_name" TEXT NOT NULL,

    CONSTRAINT "Table_pkey" PRIMARY KEY ("table_name")
);

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_table_name_fkey" FOREIGN KEY ("table_name") REFERENCES "public"."Table"("table_name") ON DELETE RESTRICT ON UPDATE CASCADE;
