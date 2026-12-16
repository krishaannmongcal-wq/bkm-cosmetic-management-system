"use client";
import { useMemo, useState } from "react";
import "./dashboard.css";

const initialProducts = [
  { id: 1, name: "Velvet Matte Lipstick", category: "Lips", variety: "Rose Nude", sku: "BKM-LIP-001", price: 299, stock: 42 },
  { id: 2, name: "Soft Blur Foundation", category: "Face", variety: "Natural Beige", sku: "BKM-FAC-001", price: 499, stock: 18 },
  { id: 3, name: "Cloud Tint Blush", category: "Cheeks", variety: "Peach Bloom", sku: "BKM-CHK-001", price: 349, stock: 9 },
  { id: 4, name: "Precision Brow Pencil", category: "Eyes", variety: "Ash Brown", sku: "BKM-EYE-001", price: 199, stock: 31 },
  { id: 5, name: "Dew Glow Highlighter", category: "Face", variety: "Champagne", sku: "BKM-FAC-002", price: 399, stock: 6 }
 ,
  { id: 6, name: "Longwear Liquid Lipstick", category: "Lips", variety: "Brick Rose", sku: "BKM-LIP-002", price: 329, stock: 24 },
  { id: 7, name: "Hydrating Lip Gloss", category: "Lips", variety: "Clear Shine", sku: "BKM-LIP-003", price: 249, stock: 36 },
  { id: 8, name: "Sheer Lip Balm Tint", category: "Lips", variety: "Berry", sku: "BKM-LIP-004", price: 179, stock: 28 },
  { id: 9, name: "Full Coverage Concealer", category: "Face", variety: "Warm Sand", sku: "BKM-FAC-003", price: 279, stock: 21 },
  { id: 10, name: "Pressed Setting Powder", category: "Face", variety: "Translucent", sku: "BKM-FAC-004", price: 299, stock: 17 },
  { id: 11, name: "Powder Blush", category: "Cheeks", variety: "Soft Coral", sku: "BKM-CHK-002", price: 289, stock: 26 },
  { id: 12, name: "Contour and Highlight Duo", category: "Face", variety: "Light Medium", sku: "BKM-FAC-005", price: 429, stock: 13 },
  { id: 13, name: "Volumizing Mascara", category: "Eyes", variety: "Black", sku: "BKM-EYE-002", price: 259, stock: 32 },
  { id: 14, name: "Liquid Eyeliner", category: "Eyes", variety: "Jet Black", sku: "BKM-EYE-003", price: 219, stock: 19 },
  { id: 15, name: "Eyeshadow Palette", category: "Eyes", variety: "Everyday Neutrals", sku: "BKM-EYE-004", price: 549, stock: 11 },
  { id: 16, name: "Brow Gel", category: "Eyes", variety: "Clear", sku: "BKM-EYE-005", price: 199, stock: 22 },
  { id: 17, name: "Makeup Brush Set", category: "Makeup Tools", variety: "8-piece set", sku: "BKM-TOOL-001", price: 399, stock: 15 },
  { id: 18, name: "Beauty Blender Sponge", category: "Makeup Tools", variety: "Pink", sku: "BKM-TOOL-002", price: 129, stock: 40 },
  { id: 19, name: "Makeup Primer", category: "Face", variety: "Pore Blurring", sku: "BKM-FAC-006", price: 349, stock: 8 },
  { id: 20, name: "Makeup Setting Spray", category: "Face", variety: "Matte Finish", sku: "BKM-FAC-007", price: 379, stock: 14 }
];
const categories = [
  ["Lips","Lipstick, lip tint, lip gloss, lip balm, lip liner"],
  ["Face","Foundation, concealer, primer, powder"],
  ["Eyes","Mascara, eyeliner, eyeshadow, brow products"],
  ["Cheeks","Blush and cheek color"],
  ["Makeup Tools","Brushes, sponges, puffs and accessories"],
  ["Highlighter","Powder and liquid highlighter"],
  ["Contour","Contour products and face palettes"],
  ["Makeup Kits","Curated makeup sets and bundles"]
];
const suppliers = [
  ["Luxe Color Cosmetics Trading","Cosmetic color products","0917-555-0101","orders@luxecolor.example"],
  ["Prime Beauty Packaging","Tubes, jars and bottles","0917-555-0102","sales@primepack.example"],
  ["Radiant Pigments Supply","Cosmetic pigments and mica","0917-555-0103","hello@radiantpigments.example"],
  ["Beauty Essentials Wholesale","Brushes and makeup tools","0917-555-0104","trade@beautyessentials.example"],
  ["Velvet Formulations Co.","Makeup bases and waxes","0917-555-0105","supply@velvetformulations.example"],
  ["ColorCraft Manufacturing Supply","Lip and eye product components","0917-555-0106","orders@colorcraft.example"]
];
const rawMaterials = [
  ["RM-001","Liquid foundation base","Base Ingredient","kg",18,5],
  ["RM-002","Loose powder base","Base Ingredient","kg",12,4],
  ["RM-003","Red iron oxide pigment","Pigment","kg",8,2],
  ["RM-004","Yellow iron oxide pigment","Pigment","kg",7,2],
  ["RM-005","Black iron oxide pigment","Pigment","kg",6,2],
  ["RM-006","Titanium dioxide","Pigment","kg",10,3],
  ["RM-007","Mica shimmer","Pigment","kg",9,3],
  ["RM-008","Beeswax","Wax","kg",14,4],
  ["RM-009","Candelilla wax","Wax","kg",8,2],
  ["RM-010","Castor oil","Oil","L",16,5],
  ["RM-011","Vitamin E","Additive","L",5,2],
  ["RM-012","Lipstick tubes","Packaging","pcs",240,60],
  ["RM-013","Compact powder cases","Packaging","pcs",120,30],
  ["RM-014","Foundation bottles 30ml","Packaging","pcs",180,40],
  ["RM-015","Mascara tubes","Packaging","pcs",90,25]
];
const nav = ["Overview","Analytics","Products","Categories","Raw Materials","Orders","Suppliers","Customers","Sales & Reports"];
export default function Home() {
  const [section,setSection] = useState("Overview");
  const [products,setProducts] = useState(initialProducts);
  const [search,setSearch] = useState("");
  const [showForm,setShowForm] = useState(false);
  const [form,setForm] = useState({name:"",category:"Lips",variety:"",sku:"",price:"",stock:""});
  const [notice,setNotice] = useState("Welcome to your BKM Cosmetic workspace.");
  const [restock,setRestock] = useState({});
  const low = products.filter(p=>p.stock<=10);
  const totalUnits = products.reduce((a,p)=>a+p.stock,0);
  const stockValue = products.reduce((a,p)=>a+p.price*p.stock,0);
  const categoryStats = categories.map(([name])=>({name,count:products.filter(p=>p.category===name).length,units:products.filter(p=>p.category===name).reduce((a,p)=>a+p.stock,0)}));
  const topStocked = [...products].sort((a,b)=>b.stock-a.stock).slice(0,5);
  const filtered = useMemo(()=>products.filter(p=>[p.name,p.category,p.variety,p.sku].join(" ").toLowerCase().includes(search.toLowerCase())),[products,search]);
  const money = n => "₱"+Number(n||0).toLocaleString("en-PH");
  function addProduct(e){e.preventDefault(); if(!form.name.trim()||!form.sku.trim())return;setProducts(p=>[{...form,id:Date.now(),price:Number(form.price)||0,stock:Number(form.stock)||0},...p]);setForm({name:"",category:"Lips",variety:"",sku:"",price:"",stock:""});setShowForm(false);setNotice("Product added to this preview.");}
  function addStock(id){const amount=Number(restock[id]||0);if(amount<1)return;setProducts(ps=>ps.map(p=>p.id===id?{...p,stock:p.stock+amount}:p));setRestock(r=>({...r,[id]:""}));setNotice("Stock quantity updated in this preview.");}
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><span className="brandmark">B</span><div><b>BKM</b><small>COSMETIC MANAGEMENT</small></div></div><div className="orgtag">COSMETIC ORGANIZATION</div><nav>{nav.map((n,i)=><button key={n} className={section===n?"active":""} onClick={()=>setSection(n)}><span>{["⌂","▥","◇","▤","▣","♧","♙","♧","▥"][i]}</span>{n}</button>)}</nav><div className="sidebottom"><div className="avatar">CA</div><div><b>Cosmetic Admin</b><small>BKM Cosmetic</small></div></div></aside>
    <section className="main"><header className="topbar"><div><small> BKM COMPANY / BKM COSMETIC</small><h1>{section}</h1></div><div className="topright"><span className="statusdot"></span><span>Admin workspace</span></div></header>
    <div className="content"><div className="welcome"><div><p className="eyebrow">COSMETIC OPERATIONS</p><h2>{section==="Overview"?"Good day, Cosmetic Admin!":section}</h2><p>Manage your products, raw materials, suppliers, and business performance in one place.</p></div><div className="welcomeicon">✿</div></div>
    {notice&&<div className="notice">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
    {section==="Overview"&&<><div className="stats"><article><small>PRODUCTS</small><strong>{products.length}</strong><em>Active catalog items</em></article><article><small>PRODUCT UNITS</small><strong>{totalUnits}</strong><em>Units on hand</em></article><article><small>LOW STOCK ITEMS</small><strong className="pink">{low.length}</strong><em>Needs attention</em></article><article><small>RETAIL STOCK VALUE</small><strong>{money(stockValue)}</strong><em>Retail stock value</em></article></div><div className="chartgrid"><article className="panel chartpanel"><div className="panelhead"><div><h3>Product distribution</h3><p>Number of products in each category</p></div><span className="charttag">BY CATEGORY</span></div><div className="bar-chart">{categoryStats.filter(x=>x.count>0).map(x=><div className="bar-item" key={x.name}><div className="bar-track"><span style={{height:Math.max(8,(x.count/Math.max(1,...categoryStats.map(y=>y.count)))*100)+"%"}}/></div><b>{x.count}</b><small>{x.name}</small></div>)}</div></article><article className="panel chartpanel"><div className="panelhead"><div><h3>Inventory health</h3><p>Current product stock status</p></div><span className="charttag">STOCK STATUS</span></div><div className="health-total"><strong>{totalUnits}</strong><span>total units on hand</span></div><div className="healthbar"><span className="healthy" style={{width:(totalUnits?Math.max(0,(totalUnits-low.reduce((a,p)=>a+p.stock,0))/totalUnits*100):0)+"%"}}/><span className="warning" style={{width:(totalUnits?low.reduce((a,p)=>a+p.stock,0)/totalUnits*100:0)+"%"}}/></div><div className="healthlegend"><span><i className="legend-good"/> Regular stock</span><span><i className="legend-low"/> Low-stock units</span></div><div className="healthstats"><div><b>{products.length-low.length}</b><small>Healthy products</small></div><div><b>{low.length}</b><small>Low-stock products</small></div></div></article></div><article className="panel dashboard-analytics"><div className="panelhead"><div><h3>Analytics overview</h3><div className="panelhead"><div><h3>Analytics overview</h3><p>Live summary of the current product catalog and stock preview</p></div><button className="textbtn" onClick={()=>setSection("Analytics")}>View full analytics →</button></div><div className="metricgrid"><div><small>PRODUCT CATEGORIES</small><strong>{categoryStats.filter(x=>x.count>0).length}</strong></div><div><small>STOCKED UNITS</small><strong>{totalUnits}</strong></div><div><small>LOW-STOCK RATE</small><strong>{products.length?Math.round(low.length/products.length*100):0}%</strong></div><div><small>AVERAGE UNITS / PRODUCT</small><strong>{products.length?Math.round(totalUnits/products.length):0}</strong></div></div><div className="category-bars">{categoryStats.filter(x=>x.count>0).map(x=><div className="metricrow" key={x.name}><div><b>{x.name}</b><small>{x.count} products · {x.units} units</small></div><div className="metricbar"><span style={{width:Math.max(4,(x.count/Math.max(1,products.length))*100)+"%"}}/></div></div>)}</div><p className="data-note">These are catalog and inventory indicators from the current dashboard preview. Sales and revenue analytics will require connected transaction records.</p></article><div className="panels"><article className="panel"><div className="panelhead"><div><h3>Inventory alerts</h3><p>Products with 10 units or fewer</p></div><button className="textbtn" onClick={()=>setSection("Products")}>View products →</button></div>{low.length?low.map(p=><div className="alertrow" key={p.id}><div><b>{p.name}</b><small>{p.category} · {p.variety}</small></div><strong>{p.stock} left</strong></div>):<p className="empty">No low-stock items.</p>}</article><article className="panel"><div className="panelhead"><div><h3>Quick actions</h3><p>Common management tasks</p></div></div><button className="action" onClick={()=>{setSection("Products");setShowForm(true)}}>＋ Add a product</button><button className="action" onClick={()=>setSection("Raw Materials")}>▤ Review raw materials</button><button className="action" onClick={()=>setSection("Sales & Reports")}>▥ Open sales reports</button></article></div><article className="panel"><div className="panelhead"><div><h3>Product snapshot</h3><p>Recently listed cosmetic products</p></div><button className="textbtn" onClick={()=>setSection("Products")}>All products →</button></div><ProductTable products={products.slice(0,5)} money={money}/></article></>}
    {section==="Analytics"&&<><div className="stats"><article><small>CATALOG ITEMS</small><strong>{products.length}</strong><em>Cosmetic products</em></article><article><small>PRODUCT UNITS</small><strong>{totalUnits}</strong><em>Current sample stock</em></article><article><small>LOW STOCK</small><strong className="pink">{low.length}</strong><em>10 units or fewer</em></article><article><small>RETAIL STOCK VALUE</small><strong>{money(stockValue)}</strong><em>Based on listed prices</em></article></div><div className="panels"><article className="panel"><div className="panelhead"><div><h3>Products by category</h3><p>Catalog count and units per makeup category</p></div></div>{categoryStats.filter(x=>x.count>0).map(x=><div className="metricrow" key={x.name}><div><b>{x.name}</b><small>{x.count} products · {x.units} units</small></div><div className="metricbar"><span style={{width:Math.max(4,(x.count/Math.max(1,products.length))*100)+"%"}}/></div></div>)}</article><article className="panel"><div className="panelhead"><div><h3>Stock watchlist</h3><p>Products that need replenishment</p></div></div>{low.length?low.map(p=><div className="alertrow" key={p.id}><div><b>{p.name}</b><small>{p.category} · {p.sku}</small></div><strong>{p.stock} left</strong></div>):<p className="empty">No low-stock products.</p>}</article></div><article className="panel"><div className="panelhead"><div><h3>Highest stock quantities</h3><p>Top five products by units on hand</p></div></div><ProductTable products={topStocked} money={money}/><p className="data-note">Sales revenue, monthly sales trends, order status, and best-selling products require connected sales and order records. These figures are not estimated.</p></article></>}
    {section==="Products"&&<article className="panel"><div className="panelhead"><div><h3>{section==="Products"?"Product catalog":section==="Categories"?"Product categories":section==="Suppliers"?"Supplier directory":"Raw material stock levels"}</h3><p>{section==="Products"?"Manage cosmetic items, categories, and varieties.":section==="Raw Materials"?"Track ingredient and packaging quantities, reorder levels, and suppliers.":"Manage makeup categories."}</p></div>{section==="Products"&&<button className="primary" onClick={()=>setShowForm(v=>!v)}>＋ Add product</button>}</div><input className="search" placeholder="Search products, category, variety, or SKU..." value={search} onChange={e=>setSearch(e.target.value)}/>{showForm&&<form className="productform" onSubmit={addProduct}><h3>New cosmetic product</h3><input placeholder="Product name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Lips</option><option>Face</option><option>Eyes</option><option>Cheeks</option><option>Makeup Tools</option></select><input placeholder="Variety / shade" value={form.variety} onChange={e=>setForm({...form,variety:e.target.value})}/><input placeholder="SKU" value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} required/><input type="number" min="0" placeholder="Selling price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><input type="number" min="0" placeholder="Initial stock" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/><button className="primary">Save product</button></form>}<div className="tablewrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>VARIETY</th><th>SKU</th><th>PRICE</th><th>STOCK</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><b>{p.name}</b></td><td>{p.category}</td><td>{p.variety||"—"}</td><td>{p.sku}</td><td>{money(p.price)}</td><td><span className={p.stock<=10?"stocklow":"stockok"}>{p.stock}</span></td></tr>)}</tbody></table></div></article>}
    {section==="Categories"&&<article className="panel"><div className="panelhead"><div><h3>Cosmetic product categories</h3><p>Makeup-only categories for BKM Cosmetic.</p></div><span className="countpill">{categories.length} categories</span></div><div className="tablewrap"><table><thead><tr><th>CATEGORY</th><th>INCLUDES</th></tr></thead><tbody>{categories.map(([name,description])=><tr key={name}><td><b>{name}</b></td><td>{description}</td></tr>)}</tbody></table></div></article>}
    {section==="Suppliers"&&<article className="panel"><div className="panelhead"><div><h3>Supplier directory</h3><p>Sample supplier records for cosmetic products, ingredients and packaging.</p></div><span className="countpill">{suppliers.length} suppliers</span></div><div className="tablewrap"><table><thead><tr><th>SUPPLIER</th><th>SPECIALTY / ITEMS SUPPLIED</th><th>PHONE</th><th>EMAIL</th></tr></thead><tbody>{suppliers.map(([name,specialty,phone,email])=><tr key={name}><td><b>{name}</b></td><td>{specialty}</td><td>{phone}</td><td>{email}</td></tr>)}</tbody></table></div></article>}
    {section==="Raw Materials"&&<article className="panel"><div className="panelhead"><div><h3>Raw material inventory</h3><p>Ingredients and packaging materials used for makeup products.</p></div><span className="countpill">{rawMaterials.length} materials</span></div><div className="tablewrap"><table><thead><tr><th>CODE</th><th>MATERIAL</th><th>CATEGORY</th><th>UNIT</th><th>ON HAND</th><th>REORDER LEVEL</th><th>STOCK STATUS</th></tr></thead><tbody>{rawMaterials.map(([code,name,category,unit,qty,reorder])=><tr key={code}><td>{code}</td><td><b>{name}</b></td><td>{category}</td><td>{unit}</td><td><span className={qty<=reorder?"stocklow":"stockok"}>{qty}</span></td><td>{reorder}</td><td><span className={qty<=reorder?"stocklow":"stockok"}>{qty<=reorder?"Reorder":"Sufficient"}</span></td></tr>)}</tbody></table></div></article>}
    {!(section==="Overview"||section==="Analytics"||section==="Products"||section==="Categories"||section==="Suppliers"||section==="Raw Materials")&&<article className="panel coming"><div className="comingicon">✿</div><h3>{section}</h3><p>This section is included in the BKM Cosmetic workspace layout. Its live database functions and reports still need to be connected.</p>{section==="Orders"&&<p>Review customer orders and fulfillment status.</p>}{section==="Customers"&&<p>View customer directory and purchase history.</p>}{section==="Sales & Reports"&&<p>Analyze product and stock performance. Sales transaction analytics will appear when sales data is connected.</p>}</article>}
    <footer>© 2026 BKM Company · BKM Cosmetic Management System</footer></div></section></main>;
}
function ProductTable({products,money}){return <div className="tablewrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>VARIETY</th><th>PRICE</th><th>STOCK</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><b>{p.name}</b></td><td>{p.category}</td><td>{p.variety}</td><td>{money(p.price)}</td><td>{p.stock}</td></tr>)}</tbody></table></div>}
