import * as fs from "fs";


export async function lerDb() {
    const arquivo = fs.readFileSync('./dist/db.json', 'utf-8')
    const json = JSON.parse(arquivo);
    return json;
}

export async function salvarNoDb(data: Response){
   
fs.writeFile('./dist/db.json', JSON.stringify(data, null, 2), err => {
  if (err) {
    console.error(err);
  } else {
    // file written successfully
  }
})


}