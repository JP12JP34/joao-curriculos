"use client";

import { useState } from "react";
import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";
import { FormCadastro } from "@/app/componentes/form-cadastro";
import { ListaCurriculos } from "@/app/componentes/lista-curriculos";
import { Toaster } from "sonner";

export default function CadastroPage() {
  const [refreshList, setRefreshList] = useState(0);

  const handleFormSuccess = () => {
    setRefreshList((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-blue-50">
      <Toaster position="top-right" richColors />
      <Header />

      <main className="flex-grow">
        <div className="mx-auto max-w-6xl px-6 py-12">
          {/* Seção de Cadastro */}
          <div className="mb-16">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-blue-900">
                Cadastro de Currículo
              </h1>
              <p className="mt-4 text-blue-700 text-lg">
                Preencha o formulário abaixo para cadastrar seu currículo na João
                Curriculos e fazer parte do nosso sistema de candidatos.
              </p>
            </div>

            <FormCadastro onSucesso={handleFormSuccess} />
          </div>

          {/* Divider */}
          <div className="my-16 border-t-2 border-blue-300"></div>

          {/* Seção de Busca e Listagem */}
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-blue-900">
                Currículos Cadastrados
              </h1>
              <p className="mt-4 text-blue-700 text-lg">
                Visualize todos os currículos cadastrados no sistema da João Curriculos.
              </p>
            </div>

            <ListaCurriculos refreshTrigger={refreshList} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
