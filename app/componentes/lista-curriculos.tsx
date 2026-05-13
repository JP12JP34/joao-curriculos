"use client";

import { useState, useEffect, useMemo } from "react";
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
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          Buscar Currículos
        </h2>

        <div className="relative">
          <FiSearch className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome ou cargo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <p className="mt-3 text-sm text-gray-600">
          {curriculos.length} {curriculos.length === 1 ? "currículo encontrado" : "currículos encontrados"}
        </p>
      </div>

      {/* Lista de Currículos */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          </div>
        ) : curriculos.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-gray-500">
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
                className="flex items-center gap-4 rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-gray-300 hover:shadow-md"
              >
                {/* Avatar */}
                <img
                  src={curriculo.fotoPerfil}
                  alt={curriculo.nome}
                  className="h-16 w-16 rounded-full border-2 border-blue-200 object-cover"
                />

                {/* Informações */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {curriculo.nome}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {curriculo.cargoDesejado}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${curriculo.email}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {curriculo.email}
                    </a>
                    <span className="text-sm text-gray-400">•</span>
                    <a
                      href={`tel:${curriculo.telefone}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {curriculo.telefone}
                    </a>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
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

      {/* Estatísticas */}
      {curriculos.length > 0 && (
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-gray-600">Total de Currículos</p>
            <p className="text-3xl font-bold text-blue-600">{curriculos.length}</p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-600">Cargos Únicos</p>
            <p className="text-3xl font-bold text-green-600">
              {new Set(curriculos.map((c) => c.cargoDesejado)).size}
            </p>
          </div>

          <div className="rounded-lg bg-purple-50 p-4">
            <p className="text-sm text-gray-600">Habilidades Totais</p>
            <p className="text-3xl font-bold text-purple-600">
              {curriculos.reduce((acc, c) => acc + c.habilidades.length, 0)}
            </p>
          </div>

          <div className="rounded-lg bg-orange-50 p-4">
            <p className="text-sm text-gray-600">Experiências Registradas</p>
            <p className="text-3xl font-bold text-orange-600">
              {curriculos.reduce((acc, c) => acc + c.experiencias.length, 0)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
