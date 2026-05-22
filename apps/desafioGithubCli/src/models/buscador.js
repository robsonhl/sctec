export async function buscador(){

  async function retornaPerfil(){
    const response = await fetch(`https://api.github.com/users/robsonhl`);
    const json = await JSON.parse(response)
    console.log(json)
  }
 
    retornaPerfil()
    
}