import { perguntar } from "../controllers/controller.js";
import { db } from "../controllers/controller.js";
import { salvarNoDb } from "./dbModel.js";
export type GithubUser ={
    login: string;
    name: string;
    id: number;
}
 
export async function recrutaDev(dev: GithubUser){

  db.push(dev)
  salvarNoDb(db)
  console.log(db);
  
  return dev;
} 

export async function pesquisaDev(){
   
    const dev = await perguntar('Digite o usuário github: ');
    return dev;
}
export async function buscarDev(dev: string){
    const buscaDev = dev.toLowerCase();
    const response = await fetch(`https://api.github.com/users/${buscaDev}`);
    const json: GithubUser = await response.json()

    
    return {
        id: json.id,
        name: json.name,
        login: json.login,
        
    };
    
}

export async function adicionarDevNaEquipe(addDev: string, dev: GithubUser){
   switch(addDev){
    case '1':
        console.log('recrutado');
        recrutaDev(dev);
        break;
    case '2': 
        return 
        break;
    default:
        console.log('Opção Invalida');
        return;        
   }
}

export async function removerDevEquipe(){
    const dev: string = await pesquisaDev();
 
    
    const devLogin = db.findIndex((e: GithubUser) => e.login === dev ) // pega o id do dev digitado.
        
 
    const arr = db.splice(devLogin, 1);
    console.log(`${db} demitido da equipe!`); 
    salvarNoDb(db); 
    
    
    
}

export async function verificaDevNaEquipe(){
    const dev: string = await pesquisaDev();
    
    const devLogin = db.findIndex((e: GithubUser) => e.login === dev ) // pega o id do dev digitado.
    const pesquisa = db.forEach(element => {
        
    });
    
    //[{nil}{nil}{n = x il}]
}

export async function lerDB(){

}