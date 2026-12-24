import React from 'react'
import { Heart } from 'lucide-react'

export default function FavoriteButton({ isFavorite, onClick }) {
  return <button type="button" onClick={onClick}>
    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'}/>
    {isFavorite ? 'Elimină din favorite' : 'Adaugă la favorite'}
  </button>
}