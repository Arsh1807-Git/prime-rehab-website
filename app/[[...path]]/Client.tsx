'use client'
import {useEffect} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import {init} from '../../public/interact.js'
export default function Client({html}:{html:string}){
 const reduced=useReducedMotion()
 useEffect(()=>init(),[html])
 return <motion.div initial={false} className="min-h-screen antialiased selection:bg-emerald-100" animate={reduced?{}:{opacity:[.86,1],y:[12,0]}} transition={{duration:.45,ease:[.22,1,.36,1]}} dangerouslySetInnerHTML={{__html:html}}/>
}
