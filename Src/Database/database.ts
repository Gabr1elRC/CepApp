import * as SQLite from "expo-sqlite";

const dbPromise = SQLite.openDatabaseAsync("ceps.db");

export async function criarTabela() {
  const db = await dbPromise;

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS ceps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cep TEXT,
      logradouro TEXT,
      bairro TEXT,
      cidade TEXT,
      estado TEXT
    );
  `);
}

export async function salvarCep(endereco: any) {
  const db = await dbPromise;

  await db.runAsync(
    `
    INSERT INTO ceps
    (cep, logradouro, bairro, cidade, estado)
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      endereco.cep,
      endereco.logradouro,
      endereco.bairro,
      endereco.localidade,
      endereco.uf,
    ]
  );
}

export async function listarCeps() {
  const db = await dbPromise;

  return await db.getAllAsync(`
    SELECT * FROM ceps
    ORDER BY id DESC
  `);
}

export async function excluirCep(id: number) {
  const db = await dbPromise;

  await db.runAsync(
    "DELETE FROM ceps WHERE id = ?",
    [id]
  );
}

export async function alterarCep(id: number, endereco: any) {
  const db = await dbPromise;

  await db.runAsync(
    `
    UPDATE ceps
    SET cep = ?, logradouro = ?, bairro = ?, cidade = ?, estado = ?
    WHERE id = ?
    `,
    [
      endereco.cep,
      endereco.logradouro,
      endereco.bairro,
      endereco.cidade,
      endereco.estado,
      id,
    ]
  );
}