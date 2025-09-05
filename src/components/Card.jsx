import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-white rounded-lg transition-base'
  
  const variants = {
    default: 'shadow-card border border-gray-100',
    elevated: 'shadow-lg border border-gray-200'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card