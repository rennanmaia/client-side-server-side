# MadeiraShop - Loja Virtual de Produtos Madeireiros

Uma landing page completa para loja virtual especializada em produtos madeireiros, desenvolvida com HTML, CSS e JavaScript vanilla.

## 🌟 Características

### Funcionalidades Principais
- **Navegação Suave**: Menu de navegação com scroll suave entre seções
- **Pesquisa Avançada**: Sistema de busca por nome, descrição ou categoria
- **Filtros Inteligentes**: Filtros por categoria e faixa de preço
- **Catálogo de Produtos**: Exibição em grid responsivo com carregamento progressivo
- **Modal de Detalhes**: Visualização detalhada de produtos com especificações técnicas
- **Carrinho de Compras**: Sistema básico de carrinho com contador de itens
- **Design Responsivo**: Adaptado para desktop, tablet e mobile

### Produtos Incluídos
- **Madeira Maciça**: Ipê, Eucalipto, Caibros de Pinus
- **Madeira Laminada**: Vigas laminadas coladas (MLC)
- **Compensados**: Naval, Plastificado
- **MDF/MDP**: Painéis crus e revestidos, OSB
- **Decks**: Cumaru e outras madeiras para áreas externas

## 🗂️ Estrutura do Projeto

```
client-side-server-side/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── images/             # Pasta para imagens
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. Servidor Local (Recomendado)
```bash
# Se estiver usando XAMPP (Windows)
1. Coloque os arquivos em: C:\xampp\htdocs\client-side-server-side\
2. Inicie o Apache no XAMPP Control Panel
3. Acesse: http://localhost/client-side-server-side/

# Usando Python (qualquer sistema)
cd client-side-server-side
python -m http.server 8000
# Acesse: http://localhost:8000

# Usando Node.js
npx http-server
# Acesse: http://localhost:8080
```

### 2. Abertura Direta no Navegador
Você também pode abrir o arquivo `index.html` diretamente no navegador, mas algumas funcionalidades podem ser limitadas.

## 🎯 Funcionalidades Detalhadas

### Sistema de Pesquisa
- Digite palavras-chave no campo de busca
- Pressione Enter ou clique no ícone de pesquisa
- A busca procura em nomes, descrições e categorias

### Filtros
- **Por Categoria**: Madeira Maciça, Laminada, Compensados, MDF/MDP, Decks
- **Por Preço**: Faixas predefinidas (R$ 0-50, R$ 50-100, etc.)
- **Combinação**: Use múltiplos filtros simultaneamente

### Visualização de Produtos
- **Grid Responsivo**: Produtos exibidos em cards organizados
- **Carregamento Progressivo**: Botão "Carregar Mais" para otimizar performance
- **Modal de Detalhes**: Clique em "Ver Detalhes" para especificações completas

### Carrinho de Compras
- Adicione produtos diretamente dos cards ou do modal
- Contador visual no ícone do carrinho
- Clique no carrinho para ver resumo dos itens

## 🎨 Personalização

### Cores e Tema
As cores principais estão definidas no CSS:
- **Verde Principal**: #4a7c59
- **Verde Escuro**: #2d5016
- **Verde Claro**: #90c695
- **Laranja**: #e67e22

### Adicionando Novos Produtos
Edite o array `products` no arquivo `script.js`:

```javascript
{
    id: 11,
    name: "Nome do Produto",
    category: "categoria", // use as categorias existentes
    price: 99.99,
    image: "🌲", // emoji ou ícone
    description: "Descrição detalhada...",
    specs: {
        "Característica 1": "Valor 1",
        "Característica 2": "Valor 2"
    }
}
```

### Modificando Categorias
Para adicionar novas categorias:
1. Atualize o select no HTML (index.html)
2. Adicione a categoria no objeto `categoryNames` (script.js)
3. Crie um novo card de categoria na seção correspondente

## 📱 Responsividade

O design é totalmente responsivo com breakpoints:
- **Desktop**: > 768px
- **Tablet**: 481px - 768px  
- **Mobile**: ≤ 480px

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: 
  - Flexbox e Grid Layout
  - Animations e Transitions
  - Media Queries
  - Custom Properties
- **JavaScript ES6+**:
  - Arrow Functions
  - Template Literals
  - Destructuring
  - Array Methods
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia

## 🌱 Funcionalidades Futuras

### Possíveis Melhorias
- [ ] Sistema de login/cadastro
- [ ] Checkout completo
- [ ] Integração com pagamentos
- [ ] Sistema de avaliações
- [ ] Comparação de produtos
- [ ] Lista de favoritos
- [ ] Chat de atendimento
- [ ] Blog/artigos sobre madeira

### Integrações Possíveis
- [ ] API de CEP para cálculo de frete
- [ ] Gateway de pagamento (PagSeguro, Mercado Pago)
- [ ] Sistema de estoque
- [ ] CRM para gestão de clientes
- [ ] Analytics (Google Analytics)

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto:
- Verifique se todos os arquivos estão na mesma pasta
- Certifique-se de que está usando um servidor local
- Teste em navegadores atualizados (Chrome, Firefox, Safari, Edge)

## 📄 Licença

Este projeto é um exemplo educacional e pode ser usado livremente para fins de aprendizado e desenvolvimento.

---

**Desenvolvido com ❤️ para demonstrar as melhores práticas em desenvolvimento web frontend**