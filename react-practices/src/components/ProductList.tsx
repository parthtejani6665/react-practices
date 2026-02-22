import { useReducer } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type CartState = {
  products: Product[];
};

type CartAction = 
    | { type: "ADD_PRODUCT"; product: { id: number; name: string } } 
    | { type: "REMOVE_PRODUCT"; productId: number }
    | { type: "INCREMENT_QUANTITY"; productId: number }
    | { type: "DECREMENT_QUANTITY"; productId: number };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_PRODUCT":
      return {
        ...state,
        products: [
          ...state.products,
          { ...action.product, price: 10, quantity: 1 },
        ],
      };
    case "REMOVE_PRODUCT":
      return {
        ...state,
        products: state.products.filter(
          (product) => product.id !== action.productId
        ),
      };
    case "INCREMENT_QUANTITY":
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.productId
            ? { ...product, quantity: product.quantity + 1 }
            : product
        ),
      };
    case "DECREMENT_QUANTITY":
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.productId && product.quantity > 0
            ? { ...product, quantity: product.quantity - 1 }
            : product
        ),  
        };
    default:
      return state;
  }
}

const ProductList = () => {
  const [state, dispatch] = useReducer(cartReducer, { products: [] });

  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      name: `Product ${state.products.length + 1}`,
    };
    dispatch({ type: "ADD_PRODUCT", product: newProduct });
  };
  
  return (      
    <div>
      <h2>Product List</h2>
      <button onClick={addProduct}>Add Product</button>
      <ul>
        {state.products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price} x {product.quantity}
            <button
              onClick={() =>
                dispatch({ type: "INCREMENT_QUANTITY", productId: product.id })
              }
            >
              +
            </button>
            <button
              onClick={() =>
                dispatch({ type: "DECREMENT_QUANTITY", productId: product.id })
              }
            >
              -
            </button>               
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_PRODUCT", productId: product.id })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;