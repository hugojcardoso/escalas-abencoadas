# Escalas Abençoadas PWA

PWA (Progressive Web App) para visualização de escalas de serviço com três categorias: Recepção, Sonorização e Escada.

## Funcionalidades

- Visualização de escalas por categoria
- Dados populados com nomes aleatórios e datas de sábados e domingos de Janeiro de 2027
- App offline-first com Service Worker
- Design responsivo e mobile-first
- Integração com manifest.json para instalação como app

## Estrutura do Projeto

```
scales-app/
├── __tests__/
│   └── scales-app.test.js    # Testes do PWA
├── public/
│   ├── icon-192.png          # Ícone para mobile
│   └── icon-512.png          # Ícone para desktop
├── escalas.json              # Dados das escalas
├── index.html                # Página principal
├── manifest.json             # Manifest do PWA
├── sw.js                     # Service Worker
├── generate-icons.js         # Script para gerar ícones
├── generate-icons-simple.js  # Script simplificado para ícones
├── package.json              # Configuração do projeto
├── jest.setup.js             # Configuração do Jest
└── README.md                 # Este arquivo
```

## Como Executar

### Instalação

1. Clone ou copie este repositório
2. Navegue até o diretório `scales-app`:
   ```bash
   cd scales-app
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

### Executar a Aplicação

Para visualizar o PWA no navegador:

1. Abra o arquivo `index.html` diretamente no navegador, ou
2. Use um servidor local como:
   ```bash
   npx serve .
   ```
   e acesse `http://localhost:3000`

### Testes

Execute os testes para validar os critérios de aceitação:

```bash
# Testes padrão
npm test

# Testes com watch mode
npm run test:watch

# Testes com cobertura de código
npm run test:coverage
```

## Critérios de Aceitação Validados

Os testes validam:

1. ✅ Arquivo JSON existe na raiz do projeto
2. ✅ JSON tem 3 categorias: Recepção, Sonorização, Escada
3. ✅ Cada categoria tem 10-15 escalas
4. ✅ Cada escala tem campos NOME e DATA
5. ✅ Nomes contêm apenas primeiros nomes em português
6. ✅ Todas as datas estão em Janeiro de 2027
7. ✅ Todas as datas são sábados ou domingos
8. ✅ Formato de datas correto (YYYY-MM-DD)
9. ✅ HTML existe e é válido
10. ✅ Manifest.json existe e tem campos obrigatórios
11. ✅ Service Worker existe e gerencia cache
12. ✅ Dados são diferentes entre categorias
13. ✅ Total de escalas: 30-45
14. ✅ PWA exibe categorias corretamente
15. ✅ PWA lê e mostra nomes e datas das escalas

## Dados

O arquivo `escalas.json` contém 3 categorias com escalas para cada sábado e domingo de Janeiro de 2027.

### Exemplo de Dados

```json
{
  "Recepção": [
    {
      "NOME": "Carlos",
      "DATA": "2027-01-01"
    }
  ],
  "Sonorização": [
    {
      "NOME": "André",
      "DATA": "2027-01-01"
    }
  ],
  "Escada": [
    {
      "NOME": "Marcos",
      "DATA": "2027-01-01"
    }
  ]
}
```

## Tecnologias Utilizadas

- HTML5 e CSS3
- JavaScript (ES Modules)
- Service Worker API
- Jest (Test Framework)
- jsdom (Test Environment)
- PWA Web Manifest

## Licença

MIT
