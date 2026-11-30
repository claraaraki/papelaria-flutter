class Produto {
  final int? id;
  final String nome;
  final String categoria;
  final double preco;

  Produto({this.id, required this.nome, required this.categoria, required this.preco});

  factory Produto.fromJson(Map<String, dynamic> json) {
    return Produto(
      id: json['id'] as int?,
      nome: json['nome'] ?? '',
      categoria: json['categoria'] ?? '',
      // aceita número ou string vinda do banco
      preco: double.tryParse(json['preco'].toString()) ?? 0,
    );
  }

  Map<String, dynamic> toJson() => {
        'nome': nome,
        'categoria': categoria,
        'preco': preco,
      };
}
