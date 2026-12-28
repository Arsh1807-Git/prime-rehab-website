import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import * as icons from 'lucide-react'
import {writeFileSync} from 'node:fs'
const out={}
for(const name of 'CalendarDays Languages MapPin BadgeCheck HeartHandshake Activity House ArrowRight ArrowUpRight Menu X Plus Expand Bone Brain HeartPulse BrainCircuit Waves Dumbbell Syringe Bandage ClipboardList Users Phone MessageCircle'.split(' ')){
 if(icons[name])out[name]=renderToStaticMarkup(createElement(icons[name],{'aria-hidden':true}))
}
writeFileSync('lib/generated.ts','export const generated:Record<string,string>='+JSON.stringify(out))
