/* router.js: Rutas, títulos y control de acceso por perfil (RIU 8, 9, 10) */
'use strict';

function links(){return !auth?[['Home','login']]:auth.role==='user'?[['Home','home'],['Pedidos','pedido'],['Pedido Ingresado','pedidos']]:[['Home','home'],['Productos','productos'],['Procesamiento de Pedido','procesamiento']]}

function title(){return {login:'Iniciar sesión',home:auth?.role==='admin'?'Panel de administración':'Tu espacio de trabajo',pedido:draft?.id?'Editar pedido '+draft.id:'Nuevo pedido',pedidos:'Pedidos ingresados',productos:'Productos',producto:productDraft?.original?'Editar producto '+productDraft.original:'Ingresar producto',procesamiento:'Procesamiento de pedido',revision:'Revisión del pedido '+(processing?.id||''),restringido:'Acceso restringido'}[route]||'LunaMarket'}

function subtitle(){return {login:'Ingresa para comenzar tu jornada.',home:auth?.role==='admin'?'Administra productos y revisa pedidos.':'Gestiona los pedidos de tu sucursal.',pedido:'Completa los datos del cliente y agrega los productos.',pedidos:'Consulta y administra los pedidos ingresados.',productos:'Consulta y administra el catálogo de productos.',producto:'Completa los datos del producto.',procesamiento:'Paso 1 de 2 · Selecciona el pedido que vas a procesar.',revision:'Paso 2 de 2 · Revisa el pedido y selecciona su destino.',restringido:'Acceso no disponible para tu perfil.'}[route]}

function go(r,force=false){if(dirty&&!force){modal('¿Salir sin guardar?','Si cambias de vista, perderás los cambios que no guardaste.','Salir sin guardar',()=>{dirty=false;db.draft=null;persist();go(r,true)},'Seguir editando');return}closeResults();selected=null;errors={};dirty=false;location.hash=r;if(route===r)loadRoute()}

function loadRoute(){closeResults();if($('#modal').open)closeModal();const requested=location.hash.slice(1)||'login';route=requested;if(!auth){route='login';if(requested!=='login')history.replaceState(null,'','#login')}else if(route==='login'){route='home';history.replaceState(null,'','#home')}const allowed=auth?.role==='admin'?['home','productos','producto','procesamiento','revision']:['home','pedido','pedidos'];if(auth&&!allowed.includes(route))route='restringido';

 if(route==='pedido'&&!draft)draft=db.draft?structuredClone(db.draft):newDraft();if(route==='producto'&&!productDraft)productDraft={id:'',name:'',qty:'',price:'',enabled:true};if(route==='revision'&&!processing){route='procesamiento';history.replaceState(null,'','#procesamiento')}render();window.scrollTo(0,0);$('#main')?.focus({preventScroll:true})}
