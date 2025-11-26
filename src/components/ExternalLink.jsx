import React from 'react'

export default function ExternalLink({ href, children, ...props }){
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      
    </a>
  )
}
//https://insuccess.ca/tof
//https://insuccess.ca/credit-repair-specialist
// https://insuccess.ca/ultimate-credit