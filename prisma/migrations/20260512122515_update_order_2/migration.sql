/*
  Warnings:

  - Added the required column `stock_quantity` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "stock_quantity" INTEGER NOT NULL,
ALTER COLUMN "status" DROP NOT NULL;
