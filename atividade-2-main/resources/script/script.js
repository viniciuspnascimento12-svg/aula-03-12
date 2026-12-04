function verificarIdade() {
    let valorDigitado = document.getElementById("idade").value;
    let idade = Number(valorDigitado);
    let resultado = document.getElementById("resultadoIdade");

    try {
        if (valorDigitado === "") {
            throw new Error("Digite sua idade!");
        }

        if (idade < 18) {
            throw new Error("Você é menor de idade!");
        }

        resultado.textContent = "Maior de idade";
        resultado.style.color = "#04d361";

    } catch (erro) {
        resultado.textContent = erro.message;
        resultado.style.color = "#f75a68";
    }
}

function dividir() {
    let n1 = Number(document.getElementById("numero1").value);
    let n2 = Number(document.getElementById("numero2").value);
    let resultado = document.getElementById("resultadoDivisao");

    try {
        if (n2 === 0) {
            throw new Error("Não é possível dividir por zero!");
        }

        resultado.textContent = "Resultado: " + (n1 / n2);
        resultado.style.color = "#04d361";

    } catch (erro) {
        resultado.textContent = erro.message;
        resultado.style.color = "#f75a68";
    }
}

function fazerLogin() {
    let usuario = document.getElementById("usuario").value.trim();
    let senha = document.getElementById("senha").value;
    let resultado = document.getElementById("resultadoLogin");

    try {
        if (usuario === "") {
            throw new Error("Digite seu usuário!");
        }

        if (senha.length < 6) {
            throw new Error("A senha deve ter pelo menos 6 caracteres!");
        }

        resultado.textContent = "Login realizado!";
        resultado.style.color = "#04d361";

    } catch (erro) {
        resultado.textContent = erro.message;
        resultado.style.color = "#f75a68";

    } finally {
        console.log("Verificação de login concluída.");
    }
}

let saldo = 500;

function realizarSaque() {
    let valor = Number(document.getElementById("saque").value);
    let resultado = document.getElementById("resultadoSaque");

    try {
        if (valor <= 0) {
            throw new Error("O valor do saque deve ser positivo!");
        }

        if (valor > saldo) {
            throw new Error("Saldo insuficiente!");
        }

        saldo = saldo - valor;

        resultado.textContent = "Saque realizado! Saldo restante: R$ " + saldo.toFixed(2);
        resultado.style.color = "#04d361";

    } catch (erro) {
        resultado.textContent = erro.message;
        resultado.style.color = "#f75a68";
    }
}
