import { menu } from './controllers/controller.js';

const main = async (): Promise<void> => { 

    menu()

};

main().catch(console.error);