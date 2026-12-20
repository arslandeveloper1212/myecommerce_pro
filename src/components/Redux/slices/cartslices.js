import { createSlice } from "@reduxjs/toolkit";
import CartData from "../../Pages/CartData";


const initialState = {
    totalPrice:0,
   
    totalQuantity: 0,
    products: CartData,
    cart:[],
}


const cartSlice = createSlice({
    name: "cart",
    initialState,
   
 
    reducers:{
        addcart: (state,action)=>{
          let find = state.cart.findIndex((item)=>item.id === action.payload.id)
          if(find>=0){
            state.cart[find].quantity +=1;
          }else{
            state.cart.push(action.payload)
          }
            
        },

        getCartTotal: (state) => {
          let { totalQuantity, totalPrice } = state.cart.reduce(
            (cartTotal, cartItem) => {
              console.log("carttotal", cartTotal);
              console.log("cartitem", cartItem);
              const { price, quantity } = cartItem;
              console.log(price, quantity);
              const itemTotal = price * quantity;
              cartTotal.totalPrice += itemTotal;
              cartTotal.totalQuantity += quantity;
              return cartTotal;
            },
            {
              totalPrice: 0,
              totalQuantity: 0,
            }
          );
          state.totalPrice = parseInt(totalPrice.toFixed(2));
          state.totalQuantity = totalQuantity;
        },


        removeItem : (state,action)=>{
          state.cart = state.cart.filter((item)=>item.id !== action.payload)
        },

        clearCart: (state) => {
          state.cart = [];
          state.totalQuantity = 0;
          state.totalPrice = 0;
        },

        increaseItemQuantity: (state,action)=>{
          state.cart= state.cart.map((item)=>{
            if(item.id === action.payload){
              return{...item, quantity: item.quantity+1};
            }
            return item;
          })
        },
        // decreaseItemQuantity: (state,action)=>{
        //   state.cart= state.cart.map((item)=>{
        //     if(item.id === action.payload){
        //       return{...item, quantity: item.quantity-1};
        //     }
        //     return item;
        //   })
        // },

        decreaseItemQuantity: (state, action) => {
          state.cart = state.cart.map((item) => {
            if (item.id === action.payload) {
              const newQuantity = item.quantity - 1;
              if (newQuantity > 0) {
                return { ...item, quantity: newQuantity };
              } else {
                
                return null;
              }
            }
            return item;
          }).filter(Boolean); 
        }

      
       
        
                
        
       




}
})



export const {addcart,getCartTotal, removeItem,increaseItemQuantity , decreaseItemQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;