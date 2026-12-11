import { X, FileText, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

export interface FichaClinicaPraticanteData {
  nome: string;
  dataNascimento: string;
  ondeLevarEmergencia: string;
  cartaoSus: string;
  cartaoPlanoSaude: string;
  cpf: string;
  rg: string;
  responsavel: string;
  parentesco: string;
  telefone: string;
  tipoSanguineo: string;
  contatoEmergencia: string;
  peso: string;
  altura: string;

  cirurgia: { possui: string; qual: string };
  remedio: { possui: string; qual: string };
  sensibilidadeSensorial: {
    possui: string;
    fala: boolean;
    tato: boolean;
    audicao: boolean;
    outros: string;
  };
  alergiaMedicamento: { possui: string; qual: string };
  sabePressao: { sabe: string; qual: string };
  tratamentoMedico: { possui: string; qual: string };
  vacinasEmDia: string;
  vacinaTetanoTempo: string;

  convulsao: string;
  ansiedadePanico: string;
  historicoDepressao: string;
  hipertenso: string;
  diabetes: string;
  asma: string;
  problemaCardiaco: string;
  transtornoAlimentar: string;
  tontura: string;
  dst: { possui: string; qual: string };
  outroProblema: { possui: string; qual: string };

  autorizaUsoEnfermagem: 'autorizo' | 'nao_autorizo' | '';
  dataAssinatura: string;
  nomeResponsavelAssinatura: string;
}

type CampoDetalhadoKey =
  | 'cirurgia'
  | 'remedio'
  | 'alergiaMedicamento'
  | 'sabePressao'
  | 'tratamentoMedico';

type CampoSimNaoKey =
  | 'convulsao'
  | 'ansiedadePanico'
  | 'historicoDepressao'
  | 'hipertenso'
  | 'diabetes'
  | 'asma'
  | 'problemaCardiaco'
  | 'transtornoAlimentar'
  | 'tontura';

interface ModalFichaClinicaPraticanteProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  data: FichaClinicaPraticanteData;
  onChange: (data: FichaClinicaPraticanteData) => void;
}

export function ModalFichaClinicaPraticante({
  isOpen,
  onClose,
  onSave,
  data,
  onChange,
}: ModalFichaClinicaPraticanteProps) {
  if (!isOpen) return null;

  const SimNaoRadio = ({
    name,
    value,
    onChangeValue,
  }: {
    name: string;
    value: string;
    onChangeValue: (v: string) => void;
  }) => (
    <div className="flex gap-3">
      <label className="flex items-center gap-1.5 cursor-pointer">
        <input
          type="radio"
          name={name}
          value="sim"
          checked={value === 'sim'}
          onChange={() => onChangeValue('sim')}
          className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
        />
        <span className="text-xs font-semibold text-gray-700">SIM</span>
      </label>
      <label className="flex items-center gap-1.5 cursor-pointer">
        <input
          type="radio"
          name={name}
          value="nao"
          checked={value === 'nao'}
          onChange={() => onChangeValue('nao')}
          className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
        />
        <span className="text-xs font-semibold text-gray-700">NÃO</span>
      </label>
    </div>
  );

  const perguntasComDetalhe: { id: CampoDetalhadoKey; label: string }[] = [
    { id: 'cirurgia', label: 'Já fez alguma cirurgia?' },
    { id: 'remedio', label: 'Toma algum remédio?' },
    { id: 'alergiaMedicamento', label: 'Alergia a medicamento?' },
    { id: 'sabePressao', label: 'Sabe qual é a sua pressão?' },
    { id: 'tratamentoMedico', label: 'Faz tratamento médico?' },
  ];

  const perguntasSimples: { id: CampoSimNaoKey; label: string }[] = [
    { id: 'convulsao', label: 'Já teve convulsão?' },
    { id: 'ansiedadePanico', label: 'Transtorno de ansiedade / pânico?' },
    { id: 'historicoDepressao', label: 'Tem histórico de depressão?' },
    { id: 'hipertenso', label: 'É hipertenso?' },
    { id: 'diabetes', label: 'Tem diabetes?' },
    { id: 'asma', label: 'Tem asma?' },
    { id: 'problemaCardiaco', label: 'Tem problema cardíaco?' },
    { id: 'transtornoAlimentar', label: 'Tem algum transtorno alimentar?' },
    { id: 'tontura', label: 'Costuma sentir tontura?' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl my-8">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Ficha Clínica - Praticantes</h2>
              <p className="text-xs text-gray-500">
                Dados pessoais, histórico de saúde e termo de consentimento
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-8 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Dados Pessoais */}
          <section className="bg-emerald-50/40 p-5 rounded-xl border border-emerald-100">
            <h3 className="text-sm font-bold text-emerald-800 mb-4 pb-2 border-b border-emerald-200 uppercase">
              Dados Pessoais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Label>Nome Completo</Label>
                <Input
                  value={data.nome}
                  onChange={(e) => onChange({ ...data, nome: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Data de Nascimento</Label>
                <Input
                  type="date"
                  value={data.dataNascimento}
                  onChange={(e) => onChange({ ...data, dataNascimento: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>

              <div className="md:col-span-2">
                <Label>Onde levar em caso de Emergência</Label>
                <Input
                  value={data.ondeLevarEmergencia}
                  onChange={(e) => onChange({ ...data, ondeLevarEmergencia: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Cartão SUS</Label>
                <Input
                  value={data.cartaoSus}
                  onChange={(e) => onChange({ ...data, cartaoSus: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>

              <div>
                <Label>Cartão Plano de Saúde</Label>
                <Input
                  value={data.cartaoPlanoSaude}
                  onChange={(e) => onChange({ ...data, cartaoPlanoSaude: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>CPF</Label>
                <Input
                  value={data.cpf}
                  onChange={(e) => onChange({ ...data, cpf: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>RG</Label>
                <Input
                  value={data.rg}
                  onChange={(e) => onChange({ ...data, rg: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>

              <div>
                <Label>Responsável</Label>
                <Input
                  value={data.responsavel}
                  onChange={(e) => onChange({ ...data, responsavel: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Parentesco</Label>
                <Input
                  value={data.parentesco}
                  onChange={(e) => onChange({ ...data, parentesco: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Telefone</Label>
                <Input
                  value={data.telefone}
                  onChange={(e) => onChange({ ...data, telefone: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>

              <div>
                <Label>Tipo Sanguíneo</Label>
                <Input
                  value={data.tipoSanguineo}
                  onChange={(e) => onChange({ ...data, tipoSanguineo: e.target.value })}
                  placeholder="Ex: O+, A-"
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Contato Emerg.</Label>
                <Input
                  value={data.contatoEmergencia}
                  onChange={(e) => onChange({ ...data, contatoEmergencia: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Peso</Label>
                  <Input
                    value={data.peso}
                    onChange={(e) => onChange({ ...data, peso: e.target.value })}
                    placeholder="Ex: 35 kg"
                    className="mt-1 bg-white"
                  />
                </div>
                <div>
                  <Label>Altura</Label>
                  <Input
                    value={data.altura}
                    onChange={(e) => onChange({ ...data, altura: e.target.value })}
                    placeholder="Ex: 1,40 m"
                    className="mt-1 bg-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Histórico de Saúde */}
          <section>
            <h3 className="text-sm font-bold text-emerald-800 mb-4 pb-2 border-b border-emerald-200 uppercase">
              Histórico de Saúde
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Coluna Esquerda */}
              <div className="space-y-4">
                {perguntasComDetalhe.slice(0, 2).map((item) => {
                  const campo = data[item.id];
                  const valorResposta = 'possui' in campo ? campo.possui : campo.sabe;

                  return (
                    <div
                      key={item.id}
                      className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Label className="text-gray-800">{item.label}</Label>
                        <SimNaoRadio
                          name={`prat-${item.id}`}
                          value={valorResposta}
                          onChangeValue={(v) => {
                            if ('possui' in campo) {
                              onChange({ ...data, [item.id]: { ...campo, possui: v } });
                            } else {
                              onChange({ ...data, [item.id]: { ...campo, sabe: v } });
                            }
                          }}
                        />
                      </div>
                      {valorResposta === 'sim' && (
                        <Input
                          placeholder="Se sim, qual?"
                          value={campo.qual}
                          onChange={(e) =>
                            onChange({ ...data, [item.id]: { ...campo, qual: e.target.value } })
                          }
                          className="bg-white h-8 text-sm"
                        />
                      )}
                    </div>
                  );
                })}

                {/* Sensibilidade Sensorial */}
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <Label className="text-gray-800 block">Possui sensibilidade sensorial?</Label>
                      <span className="text-[10px] text-gray-500">
                        Atenção à hipersensibilidade ao som (ex.: sirenes podem causar pânico)
                      </span>
                    </div>
                    <SimNaoRadio
                      name="prat-sensibilidade"
                      value={data.sensibilidadeSensorial.possui}
                      onChangeValue={(v) =>
                        onChange({
                          ...data,
                          sensibilidadeSensorial: { ...data.sensibilidadeSensorial, possui: v },
                        })
                      }
                    />
                  </div>
                  {data.sensibilidadeSensorial.possui === 'sim' && (
                    <div className="space-y-2 pt-1">
                      <div className="flex flex-wrap gap-4 text-xs text-gray-700">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={data.sensibilidadeSensorial.fala}
                            onChange={(e) =>
                              onChange({
                                ...data,
                                sensibilidadeSensorial: {
                                  ...data.sensibilidadeSensorial,
                                  fala: e.target.checked,
                                },
                              })
                            }
                          />
                          Fala
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={data.sensibilidadeSensorial.tato}
                            onChange={(e) =>
                              onChange({
                                ...data,
                                sensibilidadeSensorial: {
                                  ...data.sensibilidadeSensorial,
                                  tato: e.target.checked,
                                },
                              })
                            }
                          />
                          Tato
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={data.sensibilidadeSensorial.audicao}
                            onChange={(e) =>
                              onChange({
                                ...data,
                                sensibilidadeSensorial: {
                                  ...data.sensibilidadeSensorial,
                                  audicao: e.target.checked,
                                },
                              })
                            }
                          />
                          Audição
                        </label>
                      </div>
                      <Input
                        placeholder="Outro tipo de sensibilidade..."
                        value={data.sensibilidadeSensorial.outros}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            sensibilidadeSensorial: {
                              ...data.sensibilidadeSensorial,
                              outros: e.target.value,
                            },
                          })
                        }
                        className="bg-white h-8 text-sm"
                      />
                    </div>
                  )}
                </div>

                {perguntasComDetalhe.slice(2).map((item) => {
                  const campo = data[item.id];
                  const valorResposta = 'possui' in campo ? campo.possui : campo.sabe;

                  return (
                    <div
                      key={item.id}
                      className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Label className="text-gray-800">{item.label}</Label>
                        <SimNaoRadio
                          name={`prat-${item.id}`}
                          value={valorResposta}
                          onChangeValue={(v) => {
                            if ('possui' in campo) {
                              onChange({ ...data, [item.id]: { ...campo, possui: v } });
                            } else {
                              onChange({ ...data, [item.id]: { ...campo, sabe: v } });
                            }
                          }}
                        />
                      </div>
                      {valorResposta === 'sim' && (
                        <Input
                          placeholder="Se sim, qual?"
                          value={campo.qual}
                          onChange={(e) =>
                            onChange({ ...data, [item.id]: { ...campo, qual: e.target.value } })
                          }
                          className="bg-white h-8 text-sm"
                        />
                      )}
                    </div>
                  );
                })}

                {/* Vacinas */}
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-gray-800">Suas vacinas estão em dia?</Label>
                    <SimNaoRadio
                      name="prat-vacinas"
                      value={data.vacinasEmDia}
                      onChangeValue={(v) => onChange({ ...data, vacinasEmDia: v })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-gray-500">
                      Vacinou contra tétano há quanto tempo?
                    </Label>
                    <Input
                      value={data.vacinaTetanoTempo}
                      onChange={(e) => onChange({ ...data, vacinaTetanoTempo: e.target.value })}
                      className="bg-white h-8 text-sm mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Coluna Direita */}
              <div className="space-y-2.5">
                {perguntasSimples.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200"
                  >
                    <Label className="text-gray-800">{item.label}</Label>
                    <SimNaoRadio
                      name={`prat-${item.id}`}
                      value={data[item.id]}
                      onChangeValue={(v) => onChange({ ...data, [item.id]: v })}
                    />
                  </div>
                ))}

                {/* DST/IST */}
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <Label className="text-gray-800 block">Possui alguma DST/IST?</Label>
                      <span className="text-[10px] text-gray-500">
                        DST/IST - Doença/Infecção sexualmente transmissível
                      </span>
                    </div>
                    <SimNaoRadio
                      name="prat-dst"
                      value={data.dst.possui}
                      onChangeValue={(v) =>
                        onChange({ ...data, dst: { ...data.dst, possui: v } })
                      }
                    />
                  </div>
                  {data.dst.possui === 'sim' && (
                    <Input
                      placeholder="DST, se sim, qual?"
                      value={data.dst.qual}
                      onChange={(e) =>
                        onChange({ ...data, dst: { ...data.dst, qual: e.target.value } })
                      }
                      className="bg-white h-8 text-sm"
                    />
                  )}
                </div>

                {/* Outro problema */}
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Label className="text-gray-800">
                      Há outro problema (ex. alergia ou doença não citada)?
                    </Label>
                    <SimNaoRadio
                      name="prat-outro"
                      value={data.outroProblema.possui}
                      onChangeValue={(v) =>
                        onChange({
                          ...data,
                          outroProblema: { ...data.outroProblema, possui: v },
                        })
                      }
                    />
                  </div>
                  {data.outroProblema.possui === 'sim' && (
                    <Input
                      placeholder="Se sim, qual?"
                      value={data.outroProblema.qual}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          outroProblema: { ...data.outroProblema, qual: e.target.value },
                        })
                      }
                      className="bg-white h-8 text-sm"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Termo de Compromisso e Consentimento */}
          <section className="bg-emerald-50/40 p-5 rounded-xl border border-emerald-100 space-y-4">
            <h3 className="text-sm font-bold text-emerald-800 pb-2 border-b border-emerald-200 uppercase">
              Termo de Compromisso e Consentimento
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed text-justify">
              Eu me responsabilizo por todas as informações aqui prestadas, bem como a qualquer
              consequência que resulte da ocultação das mesmas sempre que necessárias ao atendimento
              emergencial. Em acréscimo, autorizo/não autorizo o uso das informações supra para fins
              inerentes ao exercício de enfermagem e outros relacionados ao Centro de Equoterapia da
              Polícia Militar.
            </p>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="prat-autoriza-enfermagem"
                  checked={data.autorizaUsoEnfermagem === 'autorizo'}
                  onChange={() => onChange({ ...data, autorizaUsoEnfermagem: 'autorizo' })}
                />
                Autorizo
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="prat-autoriza-enfermagem"
                  checked={data.autorizaUsoEnfermagem === 'nao_autorizo'}
                  onChange={() => onChange({ ...data, autorizaUsoEnfermagem: 'nao_autorizo' })}
                />
                Não autorizo
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <Label>Data</Label>
                <Input
                  type="date"
                  value={data.dataAssinatura}
                  onChange={(e) => onChange({ ...data, dataAssinatura: e.target.value })}
                  className="mt-1 bg-white"
                />
              </div>
              <div>
                <Label>Assinatura e nome do Responsável</Label>
                <Input
                  value={data.nomeResponsavelAssinatura}
                  onChange={(e) =>
                    onChange({ ...data, nomeResponsavelAssinatura: e.target.value })
                  }
                  placeholder={data.responsavel || 'Nome completo do responsável'}
                  className="mt-1 bg-white"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 rounded-b-xl flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={onSave}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <FileText className="h-4 w-4 mr-2" />
            Salvar Ficha Clínica do Praticante
          </Button>
        </div>
      </div>
    </div>
  );
}