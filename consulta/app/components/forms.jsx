'use client'

import { useState } from "react";
import ProcurarCep from "./cep";

export default function Forms(){
  const [cep,setCep] = useState("")
        const[endereco,setEndereco] = useState({
            logradouro: '',
            numero: '',
            bairro:'',
            cidade: '',
            uf:'',
        });
        const [error,setError] = useState('');

    function verificacao(){
      if(cep.length !== 8 && cep.length !== 0) return true
      else return false;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-center text-black">Address</h2>
      <div className="row">
        <ProcurarCep setEndereco={setEndereco} />
        {verificacao() && <p className="text-red">{error}</p>}
      </div>


      <div className="row">
        <input 
        type="text"  
        placeholder="Rua" 
        defaultValue={endereco.logradouro} 
        onClick={verificacao}
        className="w-full border rounded-md px-3 py-2 bg-gray-100  text-black"
        />
      </div>

      <div className="row">
        <input 
        type="text"  
        placeholder="Número"
        value={endereco.numero}
        onChange ={(e) => setEndereco({...endereco,numero: e.target.value})}
        onClick={verificacao}
        className="w-full border rounded-md px-3 py-2 bg-gray-100  text-black"
        />
        
      </div>

      <div className="row">
        <input 
        type="text" 
        placeholder="Bairro" 
        defaultValue={endereco.bairro} 
        onClick={verificacao}
        className="w-full border rounded-md px-3 py-2 bg-gray-100  text-black"
        />
      </div>

      <div className="row">
        <input 
        type="text" 
        placeholder="Estado" 
        defaultValue={endereco.uf} 
        onClick={verificacao}
        className="w-full border rounded-md px-3 py-2 bg-gray-100  text-black"
        />
      </div>

      <div className="row">
        <input 
        type="text" 
        placeholder="Cidade" 
        defaultValue={endereco.cidade} 
        onClick={verificacao}
        className="w-full border rounded-md px-3 py-2 bg-gray-100  text-black"
        />
      </div>
    </form>
    </div>
    )
}