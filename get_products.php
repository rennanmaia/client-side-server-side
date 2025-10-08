<?php
header('Content-Type: application/json');

// Configurações do banco
$host = 'localhost';
$db   = 'madeirashop';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    // Busca todos os produtos
    $stmt = $pdo->query("SELECT * FROM produtos");
    $produtos = $stmt->fetchAll();

    $result = [];
    foreach ($produtos as $produto) {
        // Busca especificações de cada produto
        $stmtSpecs = $pdo->prepare("SELECT chave, valor FROM especificacoes WHERE produto_id = ?");
        $stmtSpecs->execute([$produto['id']]);
        $specs = [];
        foreach ($stmtSpecs as $spec) {
            $specs[$spec['chave']] = $spec['valor'];
        }

        $result[] = [
            'id' => (int)$produto['id'],
            'name' => $produto['nome'],
            'category' => $produto['categoria'],
            'price' => (float)$produto['preco'],
            'image' => $produto['imagem_url'],
            'description' => $produto['descricao'],
            'specs' => $specs
        ];
    }

    echo json_encode($result);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao acessar o banco de dados.']);
}