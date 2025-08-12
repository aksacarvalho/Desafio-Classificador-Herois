# Sistema de Classes de Personagem

Este projeto é uma demonstração de uma **classe JavaScript (`tipoClasse`)** que cria objetos de personagem. A classe define o ataque do personagem com base em sua classe, oferecendo uma forma simples e organizada de gerenciar as habilidades básicas de cada um.

## Funcionalidades da Classe

A classe `tipoClasse` é dividida em três partes principais:

* **`constructor(nome, idade, classe)`**: O construtor inicializa o objeto com o nome, a idade e a classe. Se nenhum valor for fornecido, ele usa valores padrão como "👤 Guest".
* **`definirAtaque()`**: Este método mapeia a classe do personagem a um tipo de ataque específico, usando um objeto para fazer essa correspondência de forma limpa e escalável.
* **`mensagem()`**: Este método exibe no console uma mensagem detalhada sobre o personagem, sua classe e o ataque que ele usou.

## Como Usar

Para usar a classe, basta criar uma nova instância dela e chamar o método `mensagem()`.

### Classes e Ataques

O sistema suporta as seguintes classes, cada uma com um ataque único:

* **guerreiro**: Espada 💥
* **atirador / arqueiro**: Arco 🏹
* **mago**: Magia ⚡
* **monge**: Artes Marciais 🥋
* **ninja**: Katana 🥷

Se a classe informada não for reconhecida, o ataque padrão será **"Socos básicos 🤜"**.

### Exemplo de Código

Aqui está o exemplo de como você pode criar personagens e usar a classe:

```javascript
// Exemplo de uso
const pedroClass = new tipoClasse("Pedro", 34, "guerreiro");
pedroClass.mensagem();
// Saída: Pedro de classe guerreiro atacou usando ~> Espada 💥

const pauloClass = new tipoClasse("Paulo", 36, "atirador");
pauloClass.mensagem();
// Saída: Paulo de classe atirador atacou usando ~> Arco 🏹

const noneClass = new tipoClasse();
noneClass.mensagem();
// Saída: Insira as informações corretamente!
