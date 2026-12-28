import {clinic as c} from '../lib/clinic'
export default function robots(){return {rules:{userAgent:'*',disallow:c.reviewed?['/admin','/api/']:['/']},sitemap:c.site+'/sitemap.xml'}}
