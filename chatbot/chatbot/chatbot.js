// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client();
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(menu|Menu|dia|tarde|noite|oi|Oi|Olá|olá|ola|Ola)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from,'Olá! '+ name.split(" ")[0] + 'Ola! Quevedo Negocios. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Simulação FGTS\n2 - Emprestimos\n3 - Financiamentos\n4 - Consorcio e Cartas de Creditos\n5 - Falar com um Atendente'); //Primeira mensagem de texto
        await delay(3000); //delay de 3 segundos

    
        
    }




    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Nosso serviço oferece Consultas e Emprestimos ao FGTS 24 horas por dia, 7 dias por semana, diretamente pelo WhatsApp.\n\nO que significa que você pode fazer uma Simulação de Emprestimo imediatamente.\n\nOferecemos atendimento rapido e humanizado');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'COMO FUNCIONA?\nÉ muito simples.\n\n1º Passo\n Digite o seu CPF!\nEscolha o que desejar fazer!.\n\n2º Passo\nSimulação FGTS!\n\n3º Passo\nEmprestimo FGTS . \Sempre que precisar estamos aqui!');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Link para Visitar nossa pagina: https://https://www.facebook.com/?ref=homescreenpwa');


    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Simular Emprestimo:* Aposentado.\n\n*Simular Emprestimo:* Pensionista.\n\n*Simular Emprestimo:* beneficios,');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Link para Visitar nossa pagina: https://https://www.facebook.com/?ref=homescreenpwa');
    }

    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Simular Financiamento:* Pessoal.\n\n*Simular Financiamento:* Veiculos.\n\n*Simular Financiamento:* Imoveis,');
        
        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'https://https://www.facebook.com/?ref=homescreenpwa');

    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Fazer Carta de Credito ou Consorcio:* Pessoal ou Empresarial.\n\n*Fazer Carta de Credito ou Consorcio:* Veiculos.\n\n*Fazer Carta de Credito ou Consorcio:* Imoveis. \nVocê pode aderir aos nossos produtos ou serviços diretamente pelo nosso site ou pelo WhatsApp.\n\nApós a adesão, você terá acesso imediato ao seu grupo para dar lances');


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'https://https://www.facebook.com/?ref=homescreenpwa');


    }

    if (msg.body !== null && msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Se você tiver outras dúvidas ou precisar de mais informações, por favor, fale aqui nesse whatsapp ou visite nosso site: https://www.facebook.com/?ref=homescreenpwa ');


    }








});