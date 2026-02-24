import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalItems: 0,
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find(item => item.id === product.id)
      
      if (!existingItem) {
        state.items.push({
          id: product.id,
          name: product.title || product.name,
          price: product.price,
          image: product.thumbnail,
          category: product.category,
          rating: product.rating,
          stock: product.stock,
          description: product.description,
        })
        state.totalItems++
      }
    },
    
    removeFromWishlist: (state, action) => {
      const id = action.payload
      state.items = state.items.filter(item => item.id !== id)
      state.totalItems = state.items.length
    },
    
    clearWishlist: (state) => {
      state.items = []
      state.totalItems = 0
    },
    
    toggleWishlist: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find(item => item.id === product.id)
      
      if (existingItem) {
        state.items = state.items.filter(item => item.id !== product.id)
        state.totalItems = state.items.length
      } else {
        state.items.push({
          id: product.id,
          name: product.title || product.name,
          price: product.price,
          image: product.thumbnail,
          category: product.category,
          rating: product.rating,
          stock: product.stock,
          description: product.description,
        })
        state.totalItems++
      }
    },
  },
})

export const { addToWishlist, removeFromWishlist, clearWishlist, toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
