"use client"; 

import { useState } from "react";

export default function Cadastro() {
  
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que a página recarregue ao enviar o formulário

    try {
      // Aqui fazemos a requisição para a nossa API
      const resposta = await fetch("/api/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Transformamos os estados em um texto JSON para enviar
        body: JSON.stringify({ nome, email }),
      });

      if (resposta.ok) {
        const dados = await resposta.json();
        setMensagem(`Sucesso! Usuário ${dados.nome} (ID: ${dados.id}) foi cadastrado.`);
        // Limpa os campos após o sucesso
        setNome("");
        setEmail("");
      } else {
        setMensagem("Erro ao cadastrar usuário.");
      }
    } catch (erro) {
      setMensagem("Erro de conexão com a API.");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Novo Cadastro</h2>
      
    
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
        
        <div>
          <label htmlFor="nome">Nome: </label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={{ width: "100%", padding: "5px" }}
          />
        </div>

        <div>
          <label htmlFor="email">E-mail: </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "5px" }}
          />
        </div>

        <button type="submit" style={{ padding: "10px", cursor: "pointer", marginTop: "10px" }}>
          Cadastrar
        </button>
      </form>

  
      {mensagem && <p style={{ marginTop: "15px", fontWeight: "bold" }}>{mensagem}</p>}
    </div>
  );
}