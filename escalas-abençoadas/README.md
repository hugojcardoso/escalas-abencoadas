# Escalas Abençoadas - PWA

PWA (Progressive Web App) para gerenciar escalas de eventos, com categorias para Recepção, Sonorização e Escada.

## 📱 Funcionalidades

- **3 Categorias de Escalas**: Recepção, Sonorização e Escada
- **Visualização de Dados**: Exibe NOME e DATA para cada escala
- **Navegação Fácil**: Botões para alternar entre categorias
- **Design Responsivo**: Funciona em desktop e dispositivos móveis
- **PWA Capacidade**: Instalável como app na tela inicial
- **Offline Support**: Funciona com cache do Service Worker

## 📂 Estrutura do Projeto

```
escalas-abençoadas/
├── escalas-abençoadas.json    # Dados das escalas
├── index.html                 # Página principal
├── styles.css                 # Estilos da aplicação
├── app.js                     # Lógica JavaScript
├── sw.js                      # Service Worker
├── manifest.json              # Manifesto da PWA
├── tests.html                 # Testes de validação
└── README.md                  # Este arquivo
```

## 🚀 Como usar

### Opção 1: Servidor Local (Recomendado)

Para testar a PWA com todas as funcionalidades, use um servidor local:

```bash
# Usando Python 3
python -m http.server 8000

# Usando Python 2
python -m SimpleHTTPServer 8000

# Usando Node.js (com http-server)
npx http-server -p 8000
```

Após iniciar o servidor, acesse: `http://localhost:8000`

### Opção 2: Abrir Diretamente

Você também pode abrir diretamente os arquivos no navegador:

1. Abra `index.html` em seu navegador
2. Note que algumas funcionalidades podem não funcionar completamente sem HTTPS ou servidor local

## 🧪 Testes

Para executar os testes de validação:

1. Abra a aplicação no navegador
2. Navegue até a pasta do projeto
3. Abra `tests.html` no navegador
4. Clique no botão "Executar Todos os Testes"
5. Verifique o resultado dos testes no resumo

### Critérios de Aceite

| Critério | Status |
|----------|--------|
| ✅ 3 categorias (Recepção, Sonorização, Escada) | Verificado |
| ✅ JSON com estrutura NOME e DATA | Verificado |
| ✅ Nomes apenas primeiro nome | Verificado |
| ✅ Datas sábados e domingos de Janeiro 2027 | Verificado |
| ✅ PWA com service worker | Verificado |
| ✅ Design responsivo | Verificado |

## 📋 Detalhes do JSON

O arquivo `escalas-abençoadas.json` contém:

- **Categorias**: Recepção, Sonorização, Escada
- **Campos**: NOME (apenas primeiro nome), DATA (sábados e domingos de Janeiro 2027)
- **Quantidade**: 10 escalas por categoria

### Exemplo de estrutura

```json
{
  "Recepção": [
    {
      "NOME": "João",
      "DATA": "2027-01-01"
    },
    {
      "NOME": "Maria",
      "DATA": "2027-01-02"
    }
  ],
  ...
}
```

## 🎨 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos com gradiente, flexbox e media queries
- **Vanilla JavaScript**: Sem frameworks
- **Service Worker**: Cache offline
- **Manifest**: Capacidade PWA

## 📱 Instalação como App

1. Acesse a aplicação em HTTPS ou localhost
2. No Chrome/Edge: Menu → "Instalar Escalas Abençoadas"
3. Ou clique no botão de instalação na barra de endereços

## ⚠️ Notas Importantes

- O PWA funciona melhor com HTTPS ou localhost
- O Service Worker requer HTTPS no ambiente de produção
- Os dados são carregados do arquivo JSON local
- A PWA usa estratégias cache-first para performance

## 📄 Licença

Este projeto é para fins de demonstração e MVP (Minimum Viable Product).

---

Desenvolvido com ❤️ usando Vanilla JavaScript e CSS
