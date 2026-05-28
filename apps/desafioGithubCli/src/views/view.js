import { controller } from "../controllers/controller.js";
import { buscador } from "../models/buscador.js";
import { database } from "../models/database.js";
import { stdin, stdout } from "process"; 
import { createInterface } from "node:readline/promises";

export async function view(){
  await menu()   
  await controller(menu())
}

async function menu(){
    const interfaceConsole = createInterface(stdin, stdout);

    console.log('******************************************')
    console.log('1 - Buscar dev')
    console.log('2 - Ver equipe')
    console.log('3 - Remover dev')
    console.log('4 - Sair')
    console.log('******************************************')

    const aString = await interfaceConsole.question("Digite a opção desejada: \n");

    interfaceConsole.close();

    return interfaceConsole
}

