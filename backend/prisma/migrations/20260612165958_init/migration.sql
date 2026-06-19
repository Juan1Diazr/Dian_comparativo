-- CreateTable
CREATE TABLE "AgilCompra" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nit" TEXT,
    "proveedor" TEXT,
    "prefijo" TEXT,
    "documento" TEXT,
    "fecha" TEXT,
    "valor" REAL,
    "tpccod" TEXT,
    "tpcnom" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
