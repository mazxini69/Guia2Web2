import { useState, useMemo, useEffect, use } from 'react'
import { Header } from './components/header.jsx'
import { Footer } from './components/footer'
import { Guitar } from './components/Guitar.jsx'
import { db } from './data/db.js';



export function App() {


  function initializeCart() {
    const localStorageCart = localStorage.getItem('cart');
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  }



  const [data, setData]=useState (db);
  const [cart, setCart]=useState (initializeCart);
  useEffect ( () => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart] );

  function addToCart(guitar) {
    const itemIndex=cart.findIndex((item)=> guitar.id === item.id);
    console.log(itemIndex);
    if (itemIndex === -1) {
      guitar.quantity=1;

      setCart([...cart, guitar]);
    }
    else {
      const updatedCart=[...cart];
      updatedCart[itemIndex].quantity ++;
      setCart (updatedCart);

    }

  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map( item => {
      if(item.id === id && item.quantity < 5) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item
    })
    setCart(updatedCart)
  }

  function decreaseQuantity(id) {
    const updatedCart = cart.map( item => {
      if(item.id === id && item.quantity > 1) {
        return {
          ...item,
          quantity: item.quantity - 1
        }
      }
      return item
    })
    setCart(updatedCart)
  }

  function clearCart() {
    setCart([])
  }

  const cartTotal = useMemo( () => cart.reduce( (total, item ) => total + (item.quantity * item.price), 0 ), [cart] )







  return (
    <>
      <Header 
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        clearCart={clearCart}
        total={cartTotal}
      />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map(guitar => (
            <Guitar guitar={guitar} key={guitar.id} addToCart={addToCart}  />
            ))}
            

        </div>
        </main>
      <Footer />

      
    </>
  )
}
