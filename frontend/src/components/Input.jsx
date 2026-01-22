import React from 'react'

export default function Input({ label, type = 'text', value, onChange, name, placeholder }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm text-white">{label}</label>}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>
  )
}
