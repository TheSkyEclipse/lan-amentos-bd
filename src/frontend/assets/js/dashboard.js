'use strict';

// ===== Dados iniciais =====
let lancamentos = [
  { tipo:'receita', desc:'Sessão – Maria Silva',   data:'2025-11-10', valor:150,   efetuado:'sim' },
  { tipo:'receita', desc:'Sessão – João Souza',    data:'2025-11-10', valor:200,   efetuado:'nao' },
  { tipo:'receita', desc:'Sessão – Ana Maria',     data:'2025-11-07', valor:250,   efetuado:'sim' },
  { tipo:'despesa', desc:'Aluguel do consultório', data:'2025-11-05', valor:1200,  efetuado:'sim' },
  { tipo:'despesa', desc:'Plataforma agendamento', data:'2025-11-06', valor:79.90, efetuado:'nao' },
];

// ===== Utils =====
const el    = (s) => document.querySelector(s);
const tbody = () => el('#tabela tbody');
const fmtBRL = (v) => Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

function soma(filtro){
  return lancamentos.filter(filtro).reduce((t,l)=> t + Number(l.valor||0), 0);
}

function atualizarResumo(){
  // Totais gerais
  const totalR = soma(l => l.tipo==='receita');
  const totalD = soma(l => l.tipo==='despesa');

  // Subtotais efetuado/pendente
  const rEf = soma(l => l.tipo==='receita' && l.efetuado==='sim');
  const rPe = soma(l => l.tipo==='receita' && l.efetuado==='nao');
  const dEf = soma(l => l.tipo==='despesa' && l.efetuado==='sim');
  const dPe = soma(l => l.tipo==='despesa' && l.efetuado==='nao');

  el('#totalReceita').textContent = fmtBRL(totalR);
  el('#totalDespesa').textContent = fmtBRL(totalD);
  el('#totalSaldo').textContent   = fmtBRL(totalR - totalD);

  el('#detReceita').textContent = `Efetuado: ${fmtBRL(rEf)} • Pendente: ${fmtBRL(rPe)}`;
  el('#detDespesa').textContent = `Efetuado: ${fmtBRL(dEf)} • Pendente: ${fmtBRL(dPe)}`;
  
}

function render(){
  const q = el('#busca')?.value?.toLowerCase().trim();
  const fTipo = el('#filtroTipo')?.value;
  const fEfet = el('#filtroEfet')?.value;
  const ord   = el('#ordem')?.value;

  let rows = [...lancamentos];

  if(q){ rows = rows.filter(r => r.desc.toLowerCase().includes(q)); }
  if(fTipo && fTipo!=='todos'){ rows = rows.filter(r => r.tipo===fTipo); }
  if(fEfet && fEfet!=='todos'){ rows = rows.filter(r => r.efetuado===fEfet); }

  if(ord){
    rows.sort((a,b)=>{
      if(ord==='data-desc')  return new Date(b.data) - new Date(a.data);
      if(ord==='data-asc')   return new Date(a.data) - new Date(b.data);
      if(ord==='valor-desc') return b.valor - a.valor;
      if(ord==='valor-asc')  return a.valor - b.valor;
      return 0;
    });
  }

  const html = rows.map((r,idx)=>`
    <tr>
      <td><span class="type-pill">${r.tipo==='receita'?'Receita':'Despesa'}</span></td>
      <td>${r.desc}</td>
      <td>${new Date(r.data).toLocaleDateString('pt-BR')}</td>
      <td class="text-end"><strong>${fmtBRL(r.valor)}</strong></td>
      <td class="text-center">
        <span class="badge ${r.efetuado==='sim'?'pago':'pendente'}">${r.efetuado==='sim'?'Efetuado':'Pendente'}</span>
      </td>
      <td class="text-center">
        <button class="icon-btn" data-act="edit" data-idx="${idx}" title="Editar">
          <i class="lni lni-pen-to-square"></i>
        </button>
        <button class="icon-btn ms-1" data-act="toggle" data-idx="${idx}" title="Alternar Efetuado">
          <i class="lni lni-checkmark-circle-1"></i>
        </button>
        <button class="icon-btn ms-1" data-act="del" data-idx="${idx}" title="Excluir">
          <i class="lni lni-trash-3"></i>
        </button>
      </td>
    </tr>
  `).join('');

  tbody().innerHTML = html || `<tr><td colspan="6" class="text-center text-muted">Nenhum lançamento</td></tr>`;

  atualizarResumo();
}

// ===== Modal (novo/editar) =====
const modal = new bootstrap.Modal('#modalLanc');
let editIndex = null;

el('#btnNovo').addEventListener('click', ()=>{
  editIndex = null;
  el('#modalTitulo').textContent = 'Novo Lançamento';
  el('#inpTipo').value = 'receita';
  el('#inpData').valueAsDate = new Date();
  el('#inpDesc').value = '';
  el('#inpValor').value = '';
  el('#inpEfetuado').value = 'nao';
  modal.show();
});

el('#formLanc').addEventListener('submit', (ev)=>{
  ev.preventDefault();
  const novo = {
    tipo: el('#inpTipo').value,
    data: el('#inpData').value,
    desc: el('#inpDesc').value.trim(),
    valor: Number(el('#inpValor').value),
    efetuado: el('#inpEfetuado').value
  };
  if(editIndex===null){
    lancamentos.push(novo);
  }else{
    lancamentos[editIndex] = novo;
  }
  modal.hide();
  render();
});

// ===== Ações na tabela =====
tbody().addEventListener('click', (e)=>{
  const btn = e.target.closest('button'); if(!btn) return;
  const idx = Number(btn.dataset.idx);
  const act = btn.dataset.act;

  if(act==='del'){
    lancamentos.splice(idx,1);
    render();
  }
  if(act==='toggle'){
    lancamentos[idx].efetuado = (lancamentos[idx].efetuado==='sim'?'nao':'sim');
    render();
  }
  if(act==='edit'){
    const r = lancamentos[idx];
    editIndex = idx;
    el('#modalTitulo').textContent = 'Editar Lançamento';
    el('#inpTipo').value = r.tipo;
    el('#inpData').value = r.data;
    el('#inpDesc').value = r.desc;
    el('#inpValor').value = r.valor;
    el('#inpEfetuado').value = r.efetuado;
    modal.show();
  }
});

// ===== Filtros/Busca/Ordenação =====
['#busca','#filtroTipo','#filtroEfet','#ordem'].forEach(id=>{
  const node = el(id);
  if(!node) return;
  node.addEventListener('input', render);
  node.addEventListener('change', render);
});

// Init
render();
