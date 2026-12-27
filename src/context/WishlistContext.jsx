import { createContext,useContext,useEffect,useMemo,useState } from 'react'
const WishlistContext=createContext(null)
export function WishlistProvider({children}){const [wishlist,setWishlist]=useState(()=>JSON.parse(localStorage.getItem('eloria-wishlist')||'[]'));useEffect(()=>localStorage.setItem('eloria-wishlist',JSON.stringify(wishlist)),[wishlist]);const toggle=p=>setWishlist(items=>items.some(x=>x.id===p.id)?items.filter(x=>x.id!==p.id):[...items,p]);const has=id=>wishlist.some(x=>x.id===id);const value=useMemo(()=>({wishlist,toggle,has}),[wishlist]);return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>}
export const useWishlist=()=>useContext(WishlistContext)
