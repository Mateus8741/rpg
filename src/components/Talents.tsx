import { Personagem } from '@/models/rpgDTO'

interface TalentsProps {
  persona: Personagem
}

export function Talents({ persona }: TalentsProps) {
  const talentos = persona?.talentos ?? []

  return (
    <div className="my-7">
      <h3 className="text-lg font-semibold mb-2 text-center">Talentos</h3>

      {talentos.length === 0 ? (
        <p className="text-sm italic text-gray-400 text-center py-2">
          Nenhum talento cadastrado
        </p>
      ) : (
        <ul className="bg-white divide-y divide-gray-200 rounded">
          {talentos.map((talento, index) => (
            <li key={index} className="px-3 py-2 text-gray-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold break-words">
                  {talento.nome}
                </span>
                <span className="shrink-0 rounded-full bg-gray-700 px-2 py-0.5 text-xs font-semibold text-white">
                  Nv. {talento.nivel}
                </span>
              </div>
              {talento.descricao && (
                <p className="mt-1 text-xs text-gray-600 break-words whitespace-pre-line">
                  {talento.descricao}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
