"use client";
import {useMemo,useState} from "react";
import styles from "./shop.module.css";

const catalog=[
{name:"Velvet Matte Lipstick",category:"Lips",shade:"Rose Nude",sku:"BKM-LIP-001",price:299,stock:42},
{name:"Soft Blur Foundation",category:"Face",shade:"Natural Beige",sku:"BKM-FAC-001",price:499,stock:18},
{name:"Cloud Tint Blush",category:"Cheeks",shade:"Peach Bloom",sku:"BKM-CHK-001",price:349,stock:9},
{name:"Precision Brow Pencil",category:"Eyes",shade:"Ash Brown",sku:"BKM-EYE-001",price:199,stock:31},
{name:"Dew Glow Highlighter",category:"Face",shade:"Champagne",sku:"BKM-FAC-002",price:399,stock:6},
{name:"Longwear Liquid Lipstick",category:"Lips",shade:"Brick Rose",sku:"BKM-LIP-002",price:329,stock:24},
{name:"Hydrating Lip Gloss",category:"Lips",shade:"Clear Shine",sku:"BKM-LIP-003",price:249,stock:36},
{name:"Sheer Lip Balm Tint",category:"Lips",shade:"Berry",sku:"BKM-LIP-004",price:179,stock:28},
{name:"Full Coverage Concealer",category:"Face",shade:"Warm Sand",sku:"BKM-FAC-003",price:279,stock:21},
{name:"Pressed Setting Powder",category:"Face",shade:"Translucent",sku:"BKM-FAC-004",price:299,stock:17},
{name:"Powder Blush",category:"Cheeks",shade:"Soft Coral",sku:"BKM-CHK-002",price:289,stock:26},
{name:"Volumizing Mascara",category:"Eyes",shade:"Black",sku:"BKM-EYE-002",price:259,stock:32},
{name:"Liquid Eyeliner",category:"Eyes",shade:"Jet Black",sku:"BKM-EYE-003",price:219,stock:19},
{name:"Eyeshadow Palette",category:"Eyes",shade:"Everyday Neutrals",sku:"BKM-EYE-004",price:549,stock:11},
{name:"Makeup Brush Set",category:"Makeup Tools",shade:"8-piece set",sku:"BKM-TOOL-001",price:399,stock:15},
{name:"Beauty Blender Sponge",category:"Makeup Tools",shade:"Pink",sku:"BKM-TOOL-002",price:129,stock:40}
];
const peso=n=>"₱"+Number(n).toLocaleString("en-PH");
export default function ShopPage(){
 const [items,setItems]=useState([]),[query,setQuery]=useState(""),[category,setCategory]=useState("All"),[name,setName]=useState(""),[email,setEmail]=useState(""),[address,setAddress]=useState(""),[orders,setOrders]=useState([]),[message,setMessage]=useState("");
 const total=items.reduce((s,p)=>s+p.price*p.qty,0),count=items.reduce((s,p)=>s+p.qty,0);
 const shown=useMemo(()=>catalog.filter(p=>(category==="All"||p.category===category)&&[p.name,p.category,p.shade].join(" ").toLowerCase().includes(query.toLowerCase())),[query,category]);
 function add(p){setItems(old=>{const f=old.find(x=>x.sku===p.sku);return f?old.map(x=>x.sku===p.sku?{...x,qty:Math.min(x.qty+1,p.stock)}:x):[...old,{...p,qty:1}]});setMessage(p.name+" added to cart.");}
 function checkout(e){e.preventDefault();if(!items.length)return;const order={id:"BKM-"+Date.now().toString().slice(-7),date:new Date().toLocaleDateString("en-PH"),total,items:items.map(x=>({...x})),status:"Pending"};setOrders(o=>[order,...o]);setItems([]);setMessage("Order placed in this demo. Order number: "+order.id);}
 return <main className={styles.page}>
 <header className={styles.header}><a href="/shop" className={styles.brand}><span className={styles.logo}>B</span><span><b>BKM COSMETIC</b><small>BEAUTY, MADE FOR YOU</small></span></a><nav><a href="#products">Shop</a><a href="#checkout">Checkout</a><a href="#orders">My Orders</a></nav><a className={styles.admin} href="/">Admin portal</a></header>
 <section className={styles.hero}><div><small className={styles.eyebrow}>BKM COSMETIC ONLINE STORE</small><h1>Find your beauty essentials.</h1><p>Discover makeup favorites for lips, face, eyes, and cheeks.</p><a href="#products" className={styles.cta}>Shop collection</a></div><div className={styles.flower}>✿</div></section>
 {message&&<div className={styles.message}>{message}<button onClick={()=>setMessage("")}>×</button></div>}
 <section id="products" className={styles.section}><div className={styles.sectionHead}><div><small className={styles.eyebrow}>THE COLLECTION</small><h2>Shop makeup</h2><p>Browse our featured cosmetic products.</p></div><input placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className={styles.filters}>{["All","Lips","Face","Eyes","Cheeks","Makeup Tools"].map(x=><button key={x} className={category===x?styles.selected:""} onClick={()=>setCategory(x)}>{x}</button>)}</div><div className={styles.grid}>{shown.map(p=><article className={styles.product} key={p.sku}><div className={styles.art}><span>✿</span><small>{p.category.toUpperCase()}</small></div><div className={styles.productInfo}><small>{p.category} · {p.shade}</small><h3>{p.name}</h3><div className={styles.productBottom}><b>{peso(p.price)}</b><button disabled={!p.stock||items.some(x=>x.sku===p.sku&&x.qty>=p.stock)} onClick={()=>add(p)}>{p.stock?"Add to cart":"Out of stock"}</button></div><small>{p.stock} available</small></div></article>)}</div></section>
 <section className={styles.lower}><article id="checkout" className={styles.box}><small className={styles.eyebrow}>YOUR BAG · {count} ITEMS</small><h2>Shopping cart</h2>{items.length?items.map(p=><div className={styles.cartLine} key={p.sku}><div><b>{p.name}</b><small>{peso(p.price)} each</small></div><input aria-label={"Quantity "+p.name} type="number" min="1" max={p.stock} value={p.qty} onChange={e=>setItems(old=>old.map(x=>x.sku===p.sku?{...x,qty:Math.max(1,Math.min(p.stock,Number(e.target.value)||1))}:x))}/><b>{peso(p.price*p.qty)}</b><button onClick={()=>setItems(old=>old.filter(x=>x.sku!==p.sku))}>Remove</button></div>):<p className={styles.muted}>Your cart is empty. Add products from the collection.</p>}<div className={styles.total}><span>Order total</span><b>{peso(total)}</b></div></article>
 <article className={styles.box}><small className={styles.eyebrow}>CHECKOUT</small><h2>Delivery details</h2><form className={styles.form} onSubmit={checkout}><input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/><input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/><textarea placeholder="Complete delivery address" value={address} onChange={e=>setAddress(e.target.value)} required/><button className={styles.cta} disabled={!items.length}>Place order · {peso(total)}</button></form><small className={styles.muted}>Demo checkout only. No payment will be collected and orders are not saved to the database yet.</small></article></section>
 <section id="orders" className={styles.section}><small className={styles.eyebrow}>ORDER TRACKING</small><h2>My orders</h2><p className={styles.muted}>Orders placed during this browser session.</p>{orders.length?orders.map(o=><div className={styles.order} key={o.id}><div><b>{o.id}</b><small>{o.date} · {o.items.length} product types</small></div><span>{o.status}</span><b>{peso(o.total)}</b></div>):<p className={styles.muted}>No orders yet.</p>}</section>
 <footer className={styles.footer}>© 2026 BKM Cosmetic · Customer Portal</footer></main>;
}