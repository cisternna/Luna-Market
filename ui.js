/* ui.js: Componentes de UI: avisos y modal */
'use strict';

function notify(t){$('#live').textContent=t;document.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.textContent=t;document.body.append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),5500)}

function modal(title,msg,confirm='Entendido',action=null,cancel=''){lastFocus=document.activeElement;modalConfirm=action;modalCancel=null;$('#modal-content').innerHTML=`<h2 id="modal-title">${esc(title)}</h2><p>${esc(msg)}</p><div class="actions">${cancel?`<button type="button" data-do="modal-cancel">${esc(cancel)}</button>`:''}<button class="primary" type="button" data-do="modal-confirm">${esc(confirm)}</button></div>`;$('#modal').showModal()}

function closeModal(){ $('#modal').close();lastFocus?.isConnected&&lastFocus.focus() }
