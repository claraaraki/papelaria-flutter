const db = require('../config/db');

// Erros de conexão com o banco viram 503; demais erros de SQL viram 500
function erroBanco(res, err) {
  console.error('Erro no banco:', err.code, err.sqlMessage || err.message);
  const conexao = ['ECONNREFUSED', 'PROTOCOL_CONNECTION_LOST', 'ER_ACCESS_DENIED_ERROR',
    'ER_BAD_DB_ERROR', 'ETIMEDOUT', 'ENOTFOUND'];
  if (conexao.includes(err.code)) {
    return res.status(503).json({ erro: 'Falha na conexão com o banco de dados', codigo: err.code });
  }
  return res.status(500).json({ erro: 'Erro ao executar operação no banco de dados', codigo: err.code });
}

function idValido(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ erro: 'ID inválido' });
    return null;
  }
  return id;
}

function validarProduto(body) {
  const { nome, categoria, preco } = body || {};
  const erros = [];
  if (typeof nome !== 'string' || !nome.trim()) erros.push('nome é obrigatório');
  if (typeof categoria !== 'string' || !categoria.trim()) erros.push('categoria é obrigatória');
  const p = Number(preco);
  if (preco === undefined || preco === null || preco === '' || Number.isNaN(p) || p < 0) {
    erros.push('preco deve ser um número maior ou igual a zero');
  }
  return { erros, dados: { nome: String(nome || '').trim(), categoria: String(categoria || '').trim(), preco: p } };
}

// GET /produto
exports.listar = (req, res) => {
  db.query('SELECT id, nome, categoria, preco FROM produto ORDER BY id', (err, rows) => {
    if (err) return erroBanco(res, err);
    res.status(200).json(rows);
  });
};

// GET /produto/:id
exports.buscarPorId = (req, res) => {
  const id = idValido(req, res);
  if (id === null) return;
  db.query('SELECT id, nome, categoria, preco FROM produto WHERE id = ?', [id], (err, rows) => {
    if (err) return erroBanco(res, err);
    if (rows.length === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.status(200).json(rows[0]);
  });
};

// POST /produto
exports.criar = (req, res) => {
  const { erros, dados } = validarProduto(req.body);
  if (erros.length) return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });

  const sql = 'INSERT INTO produto (nome, categoria, preco) VALUES (?, ?, ?)';
  db.query(sql, [dados.nome, dados.categoria, dados.preco], (err, result) => {
    if (err) return erroBanco(res, err);
    res.status(201).json({ mensagem: 'Produto cadastrado com sucesso', produto: { id: result.insertId, ...dados } });
  });
};

// PUT /produto/:id
exports.atualizar = (req, res) => {
  const id = idValido(req, res);
  if (id === null) return;
  const { erros, dados } = validarProduto(req.body);
  if (erros.length) return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });

  const sql = 'UPDATE produto SET nome = ?, categoria = ?, preco = ? WHERE id = ?';
  db.query(sql, [dados.nome, dados.categoria, dados.preco, id], (err, result) => {
    if (err) return erroBanco(res, err);
    if (result.affectedRows === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.status(200).json({ mensagem: 'Produto atualizado com sucesso', produto: { id, ...dados } });
  });
};

// DELETE /produto/:id
exports.remover = (req, res) => {
  const id = idValido(req, res);
  if (id === null) return;
  db.query('DELETE FROM produto WHERE id = ?', [id], (err, result) => {
    if (err) return erroBanco(res, err);
    if (result.affectedRows === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.status(200).json({ mensagem: 'Produto removido com sucesso', id });
  });
};
