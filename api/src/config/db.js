const mysql = require('mysql');

const pool = mysql.createPool({
  connectionLimit: 10,
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'papelaria',
  // Retorna DECIMAL (preco) como número no JSON, e não como string
  typeCast: (field, next) => {
    if (field.type === 'NEWDECIMAL') {
      const v = field.string();
      return v === null ? null : parseFloat(v);
    }
    return next();
  },
});

// Testa a conexão ao iniciar
pool.getConnection((err, conn) => {
  if (err) {
    console.error('Erro ao conectar no banco de dados:', err.code || err.message);
    return;
  }
  console.log('Conectado ao banco de dados MySQL/MariaDB');
  conn.release();
});

module.exports = pool;
