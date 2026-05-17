import { stdin, stdout } from "process"; //standardIn E standardOut -> entrada padrão e saída padrão
import { createInterface } from "node:readline/promises";

import { adicao } from "./services/adicao.js";
import { multiplicacao } from "./services/multiplicacao.js";
import { divisao } from "./services/divisao.js";
import { subtracao } from "./services/subtracao.js";

import { error, log } from "node:console";

  // 1- Fazer a transformação para número -> Caso o usuário não digite um número, jogue um erro
  // 2- Criar as outras operações uma em cada arquivo e importar
  // BÔNUS: Resolver o problema do console preso quando a aplicação dá erro.


async function main() {
  
calculadora()
}

main().catch(console.log);

async function calculadora() {
   const interfaceConsole = createInterface(stdin, stdout);

  const respostaOperação = await interfaceConsole.question(
    "Digite a operação ou 'q' para sair:\n", // \n - Quebra de linha
  );
  if(respostaOperação==='q'){
   process.exit()
   
  }

  const aString = await interfaceConsole.question("Digite o primeiro número: \n");
  const bString = await interfaceConsole.question("Digite o segundo número: \n"); // string -> texto


  const a = Number(aString) // transforme
  const b = Number(bString) // transforme

  try{
   
      if(isNaN(aString)){
       console.log('Entrada informada não é um numero válido.')        
      }else{
        switch (respostaOperação) {
    case "+":
      const respostaAdicao = adicao(a, b);
      console.log(`Resposta da operação: ${respostaAdicao}`);
      break;
    case "-":
      const respostaSubtracao = subtracao(a, b);
      console.log(`Resposta da operação: ${respostaSubtracao}`);
      break;
    case "*":
      const respostaMultiplicacao = multiplicacao(a, b);
      console.log(`Resposta da operação: ${respostaMultiplicacao}`);
      break;
    case "/":
      const respostaDivisao = divisao(a, b);
      console.log(`Resposta da operação: ${respostaDivisao}`);
      break;
    default:
      throw new Error(`Não suportamos essa operação`);    
    }

      }
     
  interfaceConsole.close();
    
    
  } catch(error){
  interfaceConsole.close();
   
    console.error(error)


}


 calculadora()

}