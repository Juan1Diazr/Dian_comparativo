-- CreateTable
CREATE TABLE "DianFactura" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nit" TEXT,
    "proveedor" TEXT,
    "prefijo" TEXT,
    "folio" TEXT,
    "fecha" TEXT,
    "total" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
