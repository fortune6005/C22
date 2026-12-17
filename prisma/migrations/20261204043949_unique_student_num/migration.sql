/*
  Warnings:

  - A unique constraint covering the columns `[studentNum]` on the table `Student` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Student_studentNum_key" ON "Student"("studentNum");
