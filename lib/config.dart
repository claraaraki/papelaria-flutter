import 'package:flutter/foundation.dart';

/// Endereço da API Node.js.
/// - Web / Windows / Linux / macOS: localhost
/// - Emulador Android: 10.0.2.2 (é o "localhost" do computador)
/// - Celular físico: troque pelo IP do computador na rede (ex.: 192.168.0.10)
String get apiBaseUrl {
  if (!kIsWeb && defaultTargetPlatform == TargetPlatform.android) {
    return 'http://10.0.2.2:3000';
  }
  return 'http://localhost:3000';
}
