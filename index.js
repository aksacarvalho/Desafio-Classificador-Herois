class tipoClasse {
  constructor(nome = "👤 Guest", idade = 0, classe = "None") {
    this.nome = nome;
    this.idade = idade;
    this.classe = classe;
    this.ataque = this.definirAtaque();
  }

  definirAtaque() {
    const armas = {
      guerreiro: "Espada 💥",
      arqueiro: "Arco 🏹",
      atirador: "Arco 🏹", // Atirador e arqueiro usando a mesma arma
      mago: "Magia ⚡",
      monge: "Artes Marciais 🥋",
      ninja: "Katana 🥷"
    };

    const classeLower = this.classe.toLowerCase();
    
    // Retorna a arma correspondente ou "Socos básicos 🤜" se a classe não for encontrada
    return armas[classeLower] || "Socos básicos 🤜";
  }

  mensagem() {
    if (this.classe === "None") {
      console.log("Insira as informações corretamente!");
      return;
    }

    console.log(
      `${this.nome} de classe ${this.classe} atacou usando ~> ${this.ataque}`
    );
  }
}

// --- Exemplos de uso ---
const pedroClass = new tipoClasse("Pedro", 34, "guerreiro");
pedroClass.mensagem();

const pauloClass = new tipoClasse("Paulo", 36, "atirador");
pauloClass.mensagem();

const agostinhoClass = new tipoClasse("Agostinho", 32, "monge");
agostinhoClass.mensagem();

const tiagoClass = new tipoClasse("Tiago", 35, "mago");
tiagoClass.mensagem();

const bentoClass = new tipoClasse("Bento", 40, "ninja");
bentoClass.mensagem();

const noneClass = new tipoClasse();
noneClass.mensagem();
