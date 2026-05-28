import { stdin, stdout } from "node:process";
import readlinePromises from "node:readline/promises";
import {  pesquisaDev, buscarDev, adicionarDevNaEquipe, GithubUser, removerDevEquipe } from "../models/devModel.js";
import { lerDb } from "../models/dbModel.js";

export async function perguntar(
    pergunta: string
) {

    const prompt =
        readlinePromises.createInterface({
            input: stdin,
            output: stdout
        });

    try {
        return await prompt.question(
            pergunta
        );

    } finally {
        prompt.close();
    }
}
export const db = await lerDb(); // lê o db na memoria e anexa a const db.

export async function menu(){

    
      
   while(true){

  
    console.log('================================')
    console.log('Digite a opção desejada: ')
    console.log(" 1. Buscar Dev "); 
    console.log(" 2. Ver Equipe");
    console.log(" 3. Demitir Dev");
    console.log(" 4. Sair");

    const menu = await perguntar("Digite a opção desejada: ") ;// abre o terminal para input do usuário com a opção do menu

    switch(menu){
    case '1':
      const dev = await pesquisaDev();                   
      const retornoDevApiGithub: GithubUser = await buscarDev(dev)
      const perguntaDesejaRecrutarDev = await perguntar('Deseja recrutar o DEV? 1 - Sim 2 - Não '); 
      await adicionarDevNaEquipe(perguntaDesejaRecrutarDev, retornoDevApiGithub); 

      break; 
    case '2':
     console.log(db);
     
          
      break;
    case '3':
        const removerDev = await removerDevEquipe();
        break;
    default:
      process.exit();
      break;    
        }
      }
}


