/*
  Warnings:

  - You are about to drop the `AgilCompra` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "AgilCompra";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "AgilFactura" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nit" TEXT,
    "proveedor" TEXT,
    "prefijo" TEXT,
    "factura" TEXT,
    "fecha" TEXT,
    "valor" REAL
);
