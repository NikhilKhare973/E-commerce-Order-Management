/*
  Warnings:

  - You are about to drop the column `stock_quantity` on the `OrderItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "stock_quantity",
ALTER COLUMN "price_at_purchase" SET DATA TYPE DOUBLE PRECISION;
