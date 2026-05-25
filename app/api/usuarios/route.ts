import { NextResponse } from 'next/server';


let usuarios = [
  { id: 1, nome: 'João Silva', email: 'joao@exemplo.com' },
  { id: 2, nome: 'Maria Souza', email: 'maria@exemplo.com' },
  { id: 3, nome: 'Maria Luiza', email: 'maria@exemplo.com' }

];





// Endpoint GET: Retorna a lista de usuários
export async function GET() {
  return NextResponse.json(usuarios);
}

// Endpoint POST: Recebe dados do frontend e cria um novo usuário
export async function POST(request: Request) {
  try {
    // Pega o corpo da requisição enviada pelo formulário de cadastro
    const body = await request.json();
    
    // Cria o novo usuário gerando um ID simples (baseado no tamanho do array)
    const novoUsuario = {
      id: usuarios.length + 1,
      nome: body.nome,
      email: body.email
    };

    // Salva no nosso array local
    usuarios.push(novoUsuario);

    // Retorna o usuário criado com o status HTTP 201 (Created)
    return NextResponse.json(novoUsuario, { status: 201 });
    
  } catch (error) {
    // Tratamento de erro básico caso o JSON venha malformado
    return NextResponse.json(
      { erro: 'Falha ao processar os dados enviados.' }, 
      { status: 400 }
    );
  }
}