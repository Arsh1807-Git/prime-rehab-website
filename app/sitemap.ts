import {clinic as c} from '../lib/clinic'
import {treatments,pages} from '../lib/data'
export default function sitemap(){return c.reviewed?['','/hi'].flatMap(prefix=>[...pages.map(p=>p?'/'+p:''),...treatments.map(a=>'/treatments/'+a[0])].map(path=>({url:c.site+prefix+path}))):[]}
