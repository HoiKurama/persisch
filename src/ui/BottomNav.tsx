import { NavLink, useLocation } from 'react-router'
import { IconHeute, IconLektionen, IconMehr, IconWiederholen } from './Icons'

const TABS = [
  { pfad: '/heute', text: 'Heute', Icon: IconHeute },
  { pfad: '/lektionen', text: 'Lektionen', Icon: IconLektionen },
  { pfad: '/wiederholen', text: 'Wiederholen', Icon: IconWiederholen },
  { pfad: '/mehr', text: 'Mehr', Icon: IconMehr },
]

export function BottomNav({ faellig }: { faellig: number }) {
  const { pathname } = useLocation()
  // Unterseiten, die über „Lektionen“ erreichbar sind
  const beiLektionen = /^\/(lektion|schrift|hoeren|verben|nachschlagen|eigene|antworten)/.test(pathname)
  return (
    <nav aria-label="Hauptnavigation" className="fixed inset-x-0 bottom-0 z-20 border-t border-linie bg-grund/92 backdrop-blur-md">
      <ul className="mx-auto flex max-w-[560px] px-1 pb-[max(6px,env(safe-area-inset-bottom))] pt-1">
        {TABS.map(({ pfad, text, Icon }) => (
          <li key={pfad} className="flex-1">
            <NavLink
              to={pfad}
              className={({ isActive }) =>
                `flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-xl text-[12.5px] font-bold ${isActive || (pfad === '/lektionen' && beiLektionen) ? 'text-firuze' : 'text-tinte-2'}`
              }
            >
              <span className="relative">
                <Icon />
                {pfad === '/wiederholen' && faellig > 0 && (
                  <span className="absolute -right-3 -top-1.5 min-w-5 rounded-full bg-safran-fuell px-1 text-center text-[11px] leading-5 text-[#182244]">
                    {faellig > 99 ? '99+' : faellig}
                  </span>
                )}
              </span>
              {text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
