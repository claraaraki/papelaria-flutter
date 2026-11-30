import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config.dart';
import '../models/produto.dart';

class ApiException implements Exception {
  final String mensagem;
  ApiException(this.mensagem);
  @override
  String toString() => mensagem;
}

/// Consome as rotas GET/POST/PUT/DELETE de /produto
class ProdutoService {
  final String _url = '$apiBaseUrl/produto';
  final Map<String, String> _headers = {'Content-Type': 'application/json'};

  dynamic _tratar(http.Response res) {
    final corpo = res.body.isNotEmpty ? jsonDecode(res.body) : null;
    if (res.statusCode >= 200 && res.statusCode < 300) return corpo;
    var msg = 'Erro ${res.statusCode}';
    if (corpo is Map && corpo['erro'] != null) {
      msg = corpo['erro'];
      if (corpo['detalhes'] is List) msg += ': ${(corpo['detalhes'] as List).join(', ')}';
    }
    throw ApiException(msg);
  }

  Future<T> _executar<T>(Future<T> Function() acao) async {
    try {
      return await acao();
    } on ApiException {
      rethrow;
    } catch (_) {
      throw ApiException('Não foi possível conectar à API em $apiBaseUrl');
    }
  }

  Future<List<Produto>> listar() => _executar(() async {
        final dados = _tratar(await http.get(Uri.parse(_url))) as List;
        return dados.map((e) => Produto.fromJson(e)).toList();
      });

  Future<Produto> buscar(int id) => _executar(() async {
        return Produto.fromJson(_tratar(await http.get(Uri.parse('$_url/$id'))));
      });

  Future<void> criar(Produto p) => _executar(() async {
        _tratar(await http.post(Uri.parse(_url), headers: _headers, body: jsonEncode(p.toJson())));
      });

  Future<void> atualizar(Produto p) => _executar(() async {
        _tratar(await http.put(Uri.parse('$_url/${p.id}'), headers: _headers, body: jsonEncode(p.toJson())));
      });

  Future<void> remover(int id) => _executar(() async {
        _tratar(await http.delete(Uri.parse('$_url/$id')));
      });
}
