import { buscador } from "../models/buscador.js";
import { database } from "../models/database.js";
import { view } from "../views/view.js";
import { stdin, stdout } from "process"; 
import { createInterface } from "node:readline/promises";



export async function controller(){
    // const opcao = createInterface(stdin, stdout);
    // opcao.question('teste: ')
    // switch(opcao){
    //     case 1:
            buscador();
    //         break;
    //     case 2:
    //         break;
    //     case 3:
    //         break;
    //     case 4:
    //         break;
    //     default:
    //         break;
    // }

}