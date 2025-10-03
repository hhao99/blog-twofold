'use client';
import React, { lazy, useEffect, useRef} from 'react'
const EasyMDE = lazy(()=> import('https://cdn.jsdelivr.net/npm/easymde/dist/easymde.min.js') )

export default function MDEditor() {
    const ref = useRef(null)
    console.log(EasyMDE)
  return (
    <>
        <textarea ref={ref}></textarea>
    </>
  )
    
}