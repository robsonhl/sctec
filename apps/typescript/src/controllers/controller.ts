import { stdin, stdout } from "node:process";
import readlinePromises from "node:readline/promises";
import { salvaDev, buscarDev } from "../models/devModel.js"
import { salvarNoDb, lerDb } from "../models/dbModel.js"


export async function menu(){

  const db = await lerDb()
  

    const terminalWidow = readlinePromises.createInterface({input: stdin, output: stdout});

    console.log('================================')
    console.log('Digite a opção desejada: ')
    console.log(" 1. Buscar Dev ");
    console.log(" 2. Ver Equipe");
    console.log(" 3. Remover Dev");
    console.log(" 4. Sair");

    const menu = await terminalWidow.question("Digite a opção desejada: ")

    switch(menu){
    case '1':
        // const user = await buscarDev('robsonhl');
        // salvarNoDb(user)

        // console.log(user);
     
      
        
        console.log( db);
        
        
        
      break;
    case '2':

    
    
      
      break;
    default:
      console.log('qq coisa');
      break;    
    }
}


