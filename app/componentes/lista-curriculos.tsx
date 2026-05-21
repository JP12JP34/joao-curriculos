"use client";

import { useState, useEffect } from "react";
import { buscarCurriculos, deletarCurriculo, Curriculo } from "@/app/lib/curricuros-store";
import { FiSearch, FiTrash2, FiEye } from "react-icons/fi";
import { toast } from "sonner";

export function ListaCurriculos({ refreshTrigger }: { refreshTrigger?: number }) {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Simular delay para melhor UX
    const timer = setTimeout(() => {
      setCurriculos(buscarCurriculos(searchTerm));
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, refreshTrigger]);

  const handleDelete = (id: string, nome: string) => {
    if (window.confirm(`Tem certeza que deseja deletar o currículo de ${nome}?`)) {
      deletarCurriculo(id);
      setCurriculos(curriculos.filter((c) => c.id !== id));
      toast.success(`Currículo de ${nome} deletado com sucesso!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Barra de Busca */}
      <div className="rounded-lg border border-blue-300 bg-white p-6 shadow-md">
        <h2 className="mb-4 text-2xl font-bold text-blue-900">
          Buscar Currículos
        </h2>

        <div className="relative">
          <FiSearch className="absolute left-4 top-3.5 text-blue-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-blue-300 py-3 pl-12 pr-4 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
          />
        </div>
      </div>

      {/* Lista de Currículos */}
      <div className="rounded-lg border border-blue-300 bg-white p-6 shadow-md">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          </div>
        ) : curriculos.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-blue-600">
              {searchTerm
                ? "Nenhum currículo encontrado com esses critérios."
                : "Nenhum currículo cadastrado ainda."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {curriculos.map((curriculo) => (
              <div
                key={curriculo.id}
                className="flex items-center gap-4 rounded-lg border border-blue-200 bg-blue-50 p-4 transition hover:border-blue-400 hover:shadow-md hover:bg-blue-100"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-blue-900">
                    {curriculo.nome}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${curriculo.email}`}
                      className="text-sm text-blue-600 hover:underline font-medium"
                    >
                      {curriculo.email}
                    </a>
                    <span className="text-sm text-blue-300">•</span>
                    <a
                      href={`tel:${curriculo.telefone}`}
                      className="text-sm text-blue-600 hover:underline font-medium"
                    >
                      {curriculo.telefone}
                    </a>
                  </div>
                  <p className="mt-2 text-xs text-blue-600">
                    Cadastrado em: {curriculo.dataCadastro}
                  </p>
                </div>

                {/* Ações */}
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      toast.info(`Detalhes de ${curriculo.nome}: ${curriculo.resumoProfissional}`)
                    }
                    className="rounded-lg bg-blue-100 p-2 text-blue-600 hover:bg-blue-200"
                    title="Ver detalhes"
                  >
                    <FiEye size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(curriculo.id, curriculo.nome)}
                    className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200"
                    title="Deletar"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}