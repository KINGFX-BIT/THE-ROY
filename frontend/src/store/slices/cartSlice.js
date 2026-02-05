import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const initialState = {
  cartItems: [],
  totalPrice: 0,
  isLoading: false,
  isError: false,
  message: ''
};

// Get cart
export const getCart = createAsyncThunk(
  'cart/get',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/cart');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Add to cart
export const addToCart = createAsyncThunk(
  'cart/add',
  async (item, thunkAPI) => {
    try {
      const response = await api.post('/cart', item);
      toast.success('Item added to cart!');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update cart item
export const updateCartItem = createAsyncThunk(
  'cart/update',
  async ({ itemId, quantity }, thunkAPI) => {
    try {
      const response = await api.put(`/cart/${itemId}`, { quantity });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Remove from cart
export const removeFromCart = createAsyncThunk(
  'cart/remove',
  async (itemId, thunkAPI) => {
    try {
      const response = await api.delete(`/cart/${itemId}`);
      toast.success('Item removed from cart!');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Clear cart
export const clearCart = createAsyncThunk(
  'cart/clear',
  async (_, thunkAPI) => {
    try {
      const response = await api.delete('/cart');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = '';
    }
  },
  extraReducers: (builder) => {
    builder
      // Get cart
      .addCase(getCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.cart?.items || [];
        state.totalPrice = action.payload.cart?.totalPrice || 0;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Add to cart
      .addCase(addToCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cart?.items || [];
        state.totalPrice = action.payload.cart?.totalPrice || 0;
      })
      // Update cart item
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.cartItems = action.payload.cart?.items || [];
        state.totalPrice = action.payload.cart?.totalPrice || 0;
      })
      // Remove from cart
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cart?.items || [];
        state.totalPrice = action.payload.cart?.totalPrice || 0;
      })
      // Clear cart
      .addCase(clearCart.fulfilled, (state) => {
        state.cartItems = [];
        state.totalPrice = 0;
      });
  }
});

export const { reset } = cartSlice.actions;
export default cartSlice.reducer;
