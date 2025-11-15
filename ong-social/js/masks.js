document.addEventListener('DOMContentLoaded',()=>{

  // CPF: 000.000.000-00
  document.querySelector('#cpf')?.addEventListener('input',e=>{
    let v=e.target.value.replace(/\D/g,'').slice(0,11);
    v=v.replace(/(\d{3})(\d)/,'$1.$2');
    v=v.replace(/(\d{3})(\d)/,'$1.$2');
    v=v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
    e.target.value=v;
  });

  // Telefone: (00) 90000-0000
  document.querySelector('#tel')?.addEventListener('input',e=>{
    let v=e.target.value.replace(/\D/g,'').slice(0,11);
    v=v.replace(/^(\d{2})(\d)/,'($1) $2');
    v=v.replace(/(\d{5})(\d)/,'$1-$2');
    e.target.value=v;
  });

  // CEP: 00000-000
  document.querySelector('#cep')?.addEventListener('blur',async e=>{
    let cep=e.target.value.replace(/\D/g,'');
    if(cep.length!==8) return;
    const res=await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data=await res.json();
    if(!data.erro){
      document.querySelector('#cidade').value=data.localidade;
      document.querySelector('#estado').value=data.uf;
      document.querySelector('#endereco').value=data.logradouro;
    }
  });
  document.querySelector('#cep')?.addEventListener('input',e=>{
    let v=e.target.value.replace(/\D/g,'').slice(0,8);
    v=v.replace(/^(\d{5})(\d)/,'$1-$2');
    e.target.value=v;
  });
});