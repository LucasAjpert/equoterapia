import { useMemo, useState } from 'react';
import { Search, FileCheck, Printer, Calendar, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export type CategoriaExameDoc =
  | 'Ficha Clínica Praticante'
  | 'Ficha Clínica Profissional'
  | 'Exame Anexado'
  | 'Atestado';

export interface ItemExameDoc {
  id: string;
  titulo: string;
  categoria: CategoriaExameDoc;
  pessoaNome: string;
  perfil: 'Praticante' | 'Profissional';
  dataRegistro: string;
  observacao?: string;
}

interface BuscaExamesDocsProps {
  itens: ItemExameDoc[];
  perfilFixo?: 'Praticante' | 'Profissional';
  onSelecionarParaRelatorio?: (item: ItemExameDoc) => void;
}

export function BuscaExamesDocs({
  itens,
  perfilFixo,
  onSelecionarParaRelatorio,
}: BuscaExamesDocsProps) {
  const [termo, setTermo] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('todos');
  const [perfilFiltro, setPerfilFiltro] = useState<string>('todos');

  const opcoesCategoria = useMemo<CategoriaExameDoc[]>(() => {
    if (perfilFixo === 'Praticante') {
      return ['Ficha Clínica Praticante', 'Exame Anexado', 'Atestado'];
    }
    if (perfilFixo === 'Profissional') {
      return ['Ficha Clínica Profissional', 'Exame Anexado', 'Atestado'];
    }
    return [
      'Ficha Clínica Praticante',
      'Ficha Clínica Profissional',
      'Exame Anexado',
      'Atestado',
    ];
  }, [perfilFixo]);

  const itensFiltrados = useMemo(() => {
    const busca = termo.trim().toLowerCase();

    return itens.filter((item) => {
      if (perfilFixo && item.perfil !== perfilFixo) return false;
      if (!perfilFixo && perfilFiltro !== 'todos' && item.perfil !== perfilFiltro) return false;
      if (categoriaFiltro !== 'todos' && item.categoria !== categoriaFiltro) return false;

      if (!busca) return true;
      return (
        item.titulo.toLowerCase().includes(busca) ||
        item.pessoaNome.toLowerCase().includes(busca) ||
        item.categoria.toLowerCase().includes(busca) ||
        (item.observacao || '').toLowerCase().includes(busca)
      );
    });
  }, [itens, perfilFixo, perfilFiltro, categoriaFiltro, termo]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm md:text-base font-semibold text-gray-900 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-indigo-600" />
          Busca de Exames, Fichas e Documentos
        </h4>
        <span className="text-xs text-gray-500">{itensFiltrados.length} registro(s)</span>
      </div>

      {/* Filtros */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          perfilFixo ? 'md:grid-cols-2' : 'md:grid-cols-3'
        }`}
      >
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Buscar por nome, exame ou observação
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="Ex: Ficha Clínica, Atestado, Hemograma..."
              className="pl-9 bg-gray-50"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Tipo / Formulário
          </label>
          <select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-gray-300 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="todos">Todos os tipos</option>
            {opcoesCategoria.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {!perfilFixo && (
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700">Perfil</label>
            <select
              value={perfilFiltro}
              onChange={(e) => setPerfilFiltro(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-gray-300 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="todos">Todos</option>
              <option value="Praticante">Praticante</option>
              <option value="Profissional">Profissional</option>
            </select>
          </div>
        )}
      </div>

      {/* Lista */}
      {itensFiltrados.length === 0 ? (
        <div className="border border-dashed border-gray-200 rounded-lg py-8 px-4 text-center text-sm text-gray-500">
          Nenhum exame, ficha clínica ou documento encontrado com esses filtros.
        </div>
      ) : (
        <div className="space-y-2.5">
          {itensFiltrados.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-gray-900 text-sm">{item.titulo}</span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {item.categoria}
                  </span>
                  {!perfilFixo && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {item.perfil}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {item.pessoaNome}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.dataRegistro}
                  </span>
                </div>

                {item.observacao && (
                  <p className="text-xs text-gray-600">{item.observacao}</p>
                )}
              </div>

              {onSelecionarParaRelatorio && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onSelecionarParaRelatorio(item)}
                  className="shrink-0"
                >
                  <Printer className="w-4 h-4 mr-1.5" />
                  Puxar p/ Relatório
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}