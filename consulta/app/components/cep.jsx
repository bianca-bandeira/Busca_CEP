'use client'

import { useEffect, useState } from "react";

export default function ProcurarCep({setEndereco}){

    const [cep, setCep] = useState("");
    const [error,setError] = useState('');

    useEffect(() => {
        if(cep.length !== 8){
            return;
        }

    async function requisicao() {

        try{
            const value = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            if(value.status === 200){
                const obj = await value.json();

                if(obj.erro){
                    throw new Error("cep inválido!")
                }

                setEndereco((prev) => ({
                    ...prev,
                    logradouro: obj.logradouro,
                    bairro: obj.bairro,
                    cidade: obj.localidade,
                    uf: obj.uf,
                }));
            }
        }catch(error){
            setError(error.message)
        }

    }

    requisicao();
},[cep, setEndereco]);
   
 function verificacao(){
      if(cep.length !== 8 && cep.length !== 0){
        setError("CEP inválido")
      }
    }


    return(
        <div>
        <input
        type="text"
        placeholder="Digite o cep"
        value={cep}
        onChange={(e) => {
            setCep(e.target.value)
            setError("")}
        }
        onBlur={verificacao}
        className={`w-full border rounded-md text-black px-3 py-2 focus:outline-none focus:ring-2
          ${error ? "border-red-500 focus:ring-red-400" : "border-gray-600 focus:ring-blue-600"}
        `}
        />

        {error && <p className="text-3xl text-red">{error}</p>}
        </div>
    )

}