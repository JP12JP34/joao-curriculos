"use client";

import { useForm, useFieldArray } from "react-hook-form";
import type { Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";
import {
  FiPlus,
  FiTrash2,
  FiMail,
  FiPhone,
  FiFileText,
  FiAward,
  FiBriefcase,
} from "react-icons/fi";
import { salvarCurriculo } from "@/app/lib/curricuros-store";

const validationSchema = yup.object({
  nome: yup.string().required("Nome é obrigatório").min(3, "Mínimo 3 caracteres"),
  email: yup
    .string()
    .email("Email inválido")
    .required("Email é obrigatório"),
  telefone: yup
    .string()
    .required("Telefone é obrigatório")
    .matches(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Formato: (11) 99999-9999"),
  cpf: yup
    .string()
    .required("CPF é obrigatório")
    .matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "Formato: 000.000.000-00"),
  resumoProfissional: yup
    .string()
    .required("Resumo profissional é obrigatório")
    .min(20, "Mínimo 20 caracteres"),
  experiencias: yup
    .array()
    .of(
      yup.object({
        empresa: yup.string().required("Empresa é obrigatória"),
        cargo: yup.string().required("Cargo é obrigatório"),
        dataInicio: yup.string().required("Data de início é obrigatória"),
        dataFim: yup.string(),
        descricao: yup.string().min(10, "Mínimo 10 caracteres"),
      })
    )
    .min(1, "Adicione pelo menos uma experiência")
    .required("Experiências são obrigatórias"),
  formacoes: yup
    .array()
    .of(
      yup.object({
        instituicao: yup.string().required("Instituição é obrigatória"),
        curso: yup.string().required("Curso é obrigatório"),
        nivel: yup.string().required("Nível é obrigatório"),
        anoFormacao: yup.string().required("Ano de formação é obrigatório"),
      })
    )
    .min(1, "Adicione pelo menos uma formação")
    .required("Formações são obrigatórias"),
});

type FormData = yup.InferType<typeof validationSchema>;

export function FormCadastro({
  onSucesso,
}: {
  onSucesso?: () => void;
}) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema) as Resolver<FormData>,
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      cpf: "",
      resumoProfissional: "",
      experiencias: [{ empresa: "", cargo: "", dataInicio: "", dataFim: "", descricao: "" }],
      formacoes: [{ instituicao: "", curso: "", nivel: "", anoFormacao: "" }],
    },
  });

  const {
    fields: experienciasFields,
    append: appendExperiencia,
    remove: removeExperiencia,
  } = useFieldArray({
    control,
    name: "experiencias",
  });

  const {
    fields: formacoesFields,
    append: appendFormacao,
    remove: removeFormacao,
  } = useFieldArray({
    control,
    name: "formacoes",
  });

  const fotoPerfil = "/avatars/default.svg";

  const formatTelefone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/^(\d{2})/, "($1) ")
      .replace(/(\d{4,5})(\d{4})$/, "$1-$2")
      .slice(0, 15);
  };

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2")
      .slice(0, 14);
  };

  const onSubmit = async (data: FormData) => {
    try {
      // Remove campos vazios
      const experienciasValidas =
        data.experiencias
          ?.filter((exp) => exp.empresa || exp.cargo || exp.descricao)
          .map((exp) => ({
            empresa: exp.empresa,
            cargo: exp.cargo,
            dataInicio: exp.dataInicio,
            dataFim: exp.dataFim ?? "",
            descricao: exp.descricao ?? "",
          })) ?? [];
      const formacoesValidas = data.formacoes?.filter(
        (form) => form.instituicao || form.curso || form.nivel
      ) ?? [];
      const habilidadesValidas: string[] = [];

      const curriculo = salvarCurriculo({
        ...data,
        cargoDesejado: "",
        experiencias: experienciasValidas,
        formacoes: formacoesValidas,
        habilidades: habilidadesValidas,
        fotoPerfil,
      });

      toast.success(`Currículo de ${data.nome} salvo com sucesso!`);
      reset();
      onSucesso?.();
    } catch (error) {
      toast.error("Erro ao salvar currículo. Tente novamente.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Seção de Foto e Dados Pessoais */}
      <div className="rounded-lg border border-blue-300 bg-white p-6 shadow-md">
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-blue-900">
          <FiFileText className="text-blue-600" />
          Dados Pessoais
        </h2>

        <div className="space-y-4">
          {/* Campos principais */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-900">
                Nome Completo *
              </label>
              <input
                {...register("nome")}
                type="text"
                placeholder="João Silva"
                className="mt-1 w-full rounded-lg border border-blue-300 px-4 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-blue-900">
                  Email *
                </label>
                <div className="relative mt-1">
                  <FiMail className="absolute left-3 top-3 text-blue-400" />
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="joao@email.com"
                    className="w-full rounded-lg border border-blue-300 py-2 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-blue-900">
                  Telefone *
                </label>
                <div className="relative mt-1">
                  <FiPhone className="absolute left-3 top-3 text-blue-400" />
                  <input
                    {...register("telefone")}
                    type="text"
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                    onChange={(e) => {
                      e.target.value = formatTelefone(e.target.value);
                    }}
                    className="w-full rounded-lg border border-blue-300 py-2 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
                  />
                </div>
                {errors.telefone && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.telefone.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-900">
                  CPF *
                </label>
                <input
                  {...register("cpf")}
                  type="text"
                  placeholder="000.000.000-00"
                  maxLength={14}
                  onChange={(e) => {
                    e.target.value = formatCPF(e.target.value);
                  }}
                  className="mt-1 w-full rounded-lg border border-blue-300 px-4 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
                />
                {errors.cpf && (
                  <p className="mt-1 text-sm text-red-600">{errors.cpf.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-blue-900">
            Resumo Profissional *
          </label>
          <textarea
            {...register("resumoProfissional")}
            rows={4}
            placeholder="Descreva sua experiência profissional, competências e objetivos de carreira..."
            className="mt-2 w-full rounded-lg border border-blue-300 px-4 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
          />
          {errors.resumoProfissional && (
            <p className="mt-1 text-sm text-red-600">
              {errors.resumoProfissional.message}
            </p>
          )}
        </div>
      </div>

      {/* Experiências Profissionais */}
      <div className="rounded-lg border border-blue-300 bg-white p-6 shadow-md">
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-blue-900">
          <FiBriefcase className="text-green-600" />
          Experiências Profissionais
        </h2>

        <div className="space-y-4">
          {experienciasFields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-lg border border-blue-200 bg-blue-50 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-blue-900">
                  Experiência {index + 1}
                </h3>
                {experienciasFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExperiencia(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <FiTrash2 size={20} />
                  </button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-blue-900">
                    Empresa
                  </label>
                  <input
                    {...register(`experiencias.${index}.empresa`)}
                    type="text"
                    placeholder="Nome da empresa"
                    className="mt-1 w-full rounded-lg border border-blue-300 px-4 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
                  />
                  {errors.experiencias?.[index]?.empresa && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.experiencias[index]?.empresa?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Cargo
                  </label>
                  <input
                    {...register(`experiencias.${index}.cargo`)}
                    type="text"
                    placeholder="Seu cargo"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.experiencias?.[index]?.cargo && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.experiencias[index]?.cargo?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Data de Início
                  </label>
                  <input
                    {...register(`experiencias.${index}.dataInicio`)}
                    type="month"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.experiencias?.[index]?.dataInicio && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.experiencias[index]?.dataInicio?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Data de Fim
                  </label>
                  <input
                    {...register(`experiencias.${index}.dataFim`)}
                    type="month"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                  Descrição
                </label>
                <textarea
                  {...register(`experiencias.${index}.descricao`)}
                  rows={3}
                  placeholder="Descreva suas atividades e realizações..."
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            appendExperiencia({
              empresa: "",
              cargo: "",
              dataInicio: "",
              dataFim: "",
              descricao: "",
            })
          }
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100"
        >
          <FiPlus /> Adicionar Experiência
        </button>
      </div>

      {/* Formações Acadêmicas */}
      <div className="rounded-lg border border-blue-300 bg-white p-6 shadow-md">
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-blue-900">
          <FiAward className="text-purple-600" />
          Formações Acadêmicas
        </h2>

        <div className="space-y-4">
          {formacoesFields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-lg border border-blue-200 bg-blue-50 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-blue-900">
                  Formação {index + 1}
                </h3>
                {formacoesFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeFormacao(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <FiTrash2 size={20} />
                  </button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-blue-900">
                    Instituição
                  </label>
                  <input
                    {...register(`formacoes.${index}.instituicao`)}
                    type="text"
                    placeholder="Nome da universidade"
                    className="mt-1 w-full rounded-lg border border-blue-300 px-4 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-blue-50"
                  />
                  {errors.formacoes?.[index]?.instituicao && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.formacoes[index]?.instituicao?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Curso
                  </label>
                  <input
                    {...register(`formacoes.${index}.curso`)}
                    type="text"
                    placeholder="Nome do curso"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.formacoes?.[index]?.curso && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.formacoes[index]?.curso?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Nível de Formação
                  </label>
                  <select
                    {...register(`formacoes.${index}.nivel`)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="ensino-fundamental">Ensino Fundamental</option>
                    <option value="ensino-medio">Ensino Médio</option>
                    <option value="tecnico">Técnico</option>
                    <option value="superior">Superior</option>
                    <option value="especialização">Especialização</option>
                    <option value="mestrado">Mestrado</option>
                    <option value="doutorado">Doutorado</option>
                  </select>
                  {errors.formacoes?.[index]?.nivel && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.formacoes[index]?.nivel?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Ano de Formação
                  </label>
                  <input
                    {...register(`formacoes.${index}.anoFormacao`)}
                    type="year"
                    placeholder="2023"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.formacoes?.[index]?.anoFormacao && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.formacoes[index]?.anoFormacao?.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            appendFormacao({
              instituicao: "",
              curso: "",
              nivel: "",
              anoFormacao: "",
            })
          }
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-purple-300 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 hover:bg-purple-100"
        >
          <FiPlus /> Adicionar Formação
        </button>
      </div>

      {/* Botão de Envio */}
      <div className="flex justify-end gap-4">
        <button
          type="reset"
          className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
        >
          Limpar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Salvando..." : "Salvar Currículo"}
        </button>
      </div>
    </form>
  );
}
