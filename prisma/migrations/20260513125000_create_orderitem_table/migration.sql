/*
  Warnings:

  - You are about to drop the column `stock_quantity` on the `Order` table. All the data in the column will be lost.
  - Added the required column `stock_quantity` to the `OrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" DROP COLUMN "stock_quantity";

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "stock_quantity" INTEGER NOT NULL;
