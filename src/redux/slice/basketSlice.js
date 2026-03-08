import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    basket: [],
    total: 0,
}

const basketSlice = createSlice({
    name: 'basket',
    initialState,
    reducers: {
        addToBasket: (state, action) => {
            const exist = state.basket.find(itm => itm.id == action.payload.id && itm.selectedSize.size == action.payload.selectedSize.size);

            if(exist) {
                exist.quantity += action.payload.quantity;
            } else {
                state.basket.push({
                    ...action.payload,
                    selectedSize: action.payload.selectedSize,
                    quantity: action.payload.quantity || 1,
                });
            }
        },
        removeFromBasket: (state, action) => {
            const conf = confirm("Do You Want To Remove This Product From Your Basket?")

            if(conf) {
                state.basket = state.basket.filter(itm => itm.id !== action.payload.id || itm.selectedSize.size !== action.payload.size );
            }
        },
        clearBasket: (state) => {
            if(state.basket.length == 0) {
                alert("Basket Is Empty.") 
            } else {
                const conf = confirm("Do You Want To Clear Your Basket?");
                if(conf) {state.basket = [];}}
        },
        incrementQuantity: (state, action) => {
            const item = state.basket.find(itm => itm.id == action.payload.id && itm.selectedSize.size == action.payload.size);
            if (item) item.quantity += 1;
        },
        decrementQuantity: (state, action) => {
            const item = state.basket.find(itm => itm.id == action.payload.id && itm.selectedSize.size == action.payload.size);
            if (item && item.quantity > 1) item.quantity -= 1;
        }
    }
})

export const { addToBasket, removeFromBasket, clearBasket, incrementQuantity, decrementQuantity } = basketSlice.actions;
export default basketSlice.reducer;