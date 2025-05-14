"use client"

export default function ButtonCancelar({ onClick }) {
  return (
    <button
      className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md font-medium flex items-center transition-colors duration-200"
      onClick={onClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 mr-2"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>
      Cancelar
    </button>
  )
}
