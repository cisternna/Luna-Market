/* state.js: Estado, datos de ejemplo (localStorage) y reglas de uso de productos */
'use strict';

const KEY='lunamarket-e2-v1';const $=s=>document.querySelector(s);const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const money=n=>'$'+Math.round(Number(n)||0).toLocaleString('es-CL');

const accounts={user:{password:'User2026',name:'Camila Rojas',role:'user'},admin:{password:'Admin2026',name:'Matías Pérez',role:'admin'}};

const seed=()=>({products:[{id:'101',name:'Tallarines',qty:25,price:1500,enabled:true},{id:'102',name:'Tallo de apio',qty:18,price:800,enabled:true},{id:'103',name:'Arroz',qty:0,price:1100,enabled:false},{id:'104',name:'Tallo de perejil',qty:30,price:600,enabled:true},{id:'105',name:'Leche',qty:20,price:1200,enabled:true}],orders:[{id:'PED-001',name:'Camila Rojas',run:'12.345.678-K',phone:'+56912345678',email:'camila@ejemplo.cl',address:'2 Norte 123, Talca',items:[{product:'101',name:'Tallarines',qty:2,price:1500},{product:'102',name:'Tallo de apio',qty:3,price:800}]},{id:'PED-002',name:'Matías Pérez',run:'11.222.333-K',phone:'+56987654321',email:'matias@ejemplo.cl',address:'1 Sur 456, Talca',items:[{product:'101',name:'Tallarines',qty:2,price:1500}]}],history:[],used:['101','102'],next:3,failures:{},draft:null});

let db;try{db=JSON.parse(localStorage.getItem(KEY))||seed()}catch{db=seed()};let auth=null;try{const a=sessionStorage.getItem(KEY+'-session');if(accounts[a])auth={...accounts[a],username:a}}catch{}

let selected=null,route='',draft=null,productDraft=null,processing=null,dirty=false,errors={},vb='',dest='',lastFocus=null,modalConfirm=null,modalCancel=null,toastTimer;

function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch{notify('Los cambios se conservarán mientras esta pestaña siga abierta.')}}

function persistAuth(){try{auth?sessionStorage.setItem(KEY+'-session',auth.username):sessionStorage.removeItem(KEY+'-session')}catch{}}

const blank=()=>({product:'',query:'',qty:''});const newDraft=()=>({id:null,name:'',run:'',phone:'',email:'',address:'',items:Array.from({length:5},blank)});

const total=o=>o.items.reduce((n,i)=>n+(Number(i.qty)||0)*(Number(i.price)||0),0);

const product=id=>db.products.find(p=>p.id===id);const activeUse=id=>db.orders.some(o=>o.items.some(i=>i.product===id))||(db.draft?.items||[]).some(i=>i.product===id);const everUsed=id=>db.used.includes(id)||activeUse(id)||db.history.some(o=>o.items.some(i=>i.product===id));
