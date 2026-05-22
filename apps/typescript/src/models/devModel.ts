import { stdin, stdout } from "node:process";


export async function salvaDev(dev){
    const json = await dev.json(); // json -> obj
    console.log(json.login);
}

export async function buscarDev(dev){
    const buscaDev = dev.toLowerCase();
    const response = await fetch(`https://api.github.com/users/${buscaDev}`);
    const json = await response.json()
    return json;
    
}

export async function adicionarDevNaEquipe(dev){

}

export async function removerDevEquipe(dev){

}

export async function verificaDevNaEquipe(dev){
    
}

export async function lerDB(){

}