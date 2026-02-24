import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunks for API calls
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products')
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      const data = await response.json()
      return data.products
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories')
      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async (category, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/category/${category}`)
      if (!response.ok) {
        throw new Error('Failed to fetch products by category')
      }
      const data = await response.json()
      return data.products
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const searchProductsAPI = createAsyncThunk(
  'products/searchProducts',
  async (query, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/search?q=${query}`)
      if (!response.ok) {
        throw new Error('Failed to search products')
      }
      const data = await response.json()
      return data.products
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  products: [],
  loading: false,
  error: null,
  filteredProducts: [],
  categories: [],
  selectedCategory: 'all',
  searchQuery: '',
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload
      state.filteredProducts = action.payload
      state.loading = false
      state.error = null
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload
      if (action.payload === 'all') {
        state.filteredProducts = state.products
      } else {
        state.filteredProducts = state.products.filter(
          product => product.category === action.payload
        )
      }
    },
    
    searchProducts: (state, action) => {
      state.searchQuery = action.payload
      const query = action.payload.toLowerCase()
      
      let filtered = state.products
      
      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(
          product => product.category === state.selectedCategory
        )
      }
      
      if (query) {
        filtered = filtered.filter(
          product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        )
      }
      
      state.filteredProducts = filtered
    },
    
    setCategories: (state, action) => {
      state.categories = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
        state.filteredProducts = action.payload
        state.error = null
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // fetchCategories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        // Handle both string and object category formats
        const categoryNames = action.payload.map(cat => 
          typeof cat === 'string' ? cat : cat.name || cat.slug || String(cat)
        )
        state.categories = ['all', ...categoryNames]
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // fetchProductsByCategory
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
        state.filteredProducts = action.payload
        state.error = null
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // searchProductsAPI
      .addCase(searchProductsAPI.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchProductsAPI.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
        state.filteredProducts = action.payload
        state.error = null
      })
      .addCase(searchProductsAPI.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {
  setProducts,
  setLoading,
  setError,
  filterByCategory,
  searchProducts,
  setCategories,
} = productSlice.actions

export default productSlice.reducer
