import './utilities.css'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/noto-sans-devanagari'
export default async function Layout({children,params}:{children:React.ReactNode,params:Promise<{path?:string[]}>}){
 return <html lang={(await params).path?.[0]==='hi'?'hi':'en'}><head><link href="/site.css" rel="stylesheet"/></head><body id="top">{children}</body></html>
}
