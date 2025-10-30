
// Validation utilities: masks, consistency checks and form hookup
import Storage from './storage.js';

function maskCPF(v){
  v = v.replace(/\D/g,'').slice(0,11);
  if(v.length<=3) return v;
  if(v.length<=6) return v.slice(0,3)+'.'+v.slice(3);
  if(v.length<=9) return v.slice(0,3)+'.'+v.slice(3,6)+'.'+v.slice(6);
  return v.slice(0,3)+'.'+v.slice(3,6)+'.'+v.slice(6,9)+'-'+v.slice(9);
}
function maskTel(v){
  v = v.replace(/\D/g,'').slice(0,11);
  if(v.length<=2) return '('+v;
  if(v.length<=7) return '('+v.slice(0,2)+') '+v.slice(2);
  if(v.length<=11) return '('+v.slice(0,2)+') '+v.slice(2,7)+'-'+v.slice(7);
  return v;
}
function maskCEP(v){
  v = v.replace(/\D/g,'').slice(0,8);
  if(v.length<=5) return v;
  return v.slice(0,5)+'-'+v.slice(5);
}

// Basic CPF validation (digit verification)
function validateCPF(cpf){
  if(!cpf) return false;
  const nums = cpf.replace(/\D/g,'');
  if(nums.length!==11) return false;
  // invalid known patterns
  if(/^([0-9])\1+$/.test(nums)) return false;
  // calc digits
  const calc = (arr, pos) => {
    let sum = 0;
    for(let i=0;i<pos;i++){ sum += parseInt(arr[i]) * (pos+1 - i); }
    let res = (sum * 10) % 11;
    return res === 10 ? 0 : res;
  };
  const arr = nums.split('');
  const d1 = calc(arr,9);
  const d2 = calc(arr,10);
  return d1 === parseInt(arr[9]) && d2 === parseInt(arr[10]);
}

function ageFromDOB(dob){
  if(!dob) return null;
  const birth = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if(m<0 || (m===0 && now.getDate() < birth.getDate())) age--;
  return age;
}

export default {
  setupForm(form, StorageModule){
    // masks
    const cpf = form.querySelector('#cpf');
    const tel = form.querySelector('#telefone');
    const cep = form.querySelector('#cep');
    if(cpf) cpf.addEventListener('input', e => { cpf.value = maskCPF(cpf.value); });
    if(tel) tel.addEventListener('input', e => { tel.value = maskTel(tel.value); });
    if(cep) cep.addEventListener('input', e => { cep.value = maskCEP(cep.value); });

    form.addEventListener('submit', function(e){
      e.preventDefault();
      // gather
      const data = {
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        cpf: form.cpf.value.trim(),
        telefone: form.telefone.value.trim(),
        nascimento: form.nascimento.value,
        cep: form.cep.value.trim(),
        cidade: form.cidade.value.trim(),
        estado: form.estado.value,
        tipo: form.tipo.value
      };

      // native validity
      if(!form.checkValidity()){
        form.querySelector(':invalid').focus();
        alert('Por favor, preencha os campos obrigatórios corretamente.');
        return;
      }

      // consistency checks
      if(!validateCPF(data.cpf)){
        alert('CPF inválido. Verifique os dígitos.');
        form.cpf.focus(); return;
      }

      const age = ageFromDOB(data.nascimento);
      if(age !== null && age < 16){
        alert('Para se cadastrar você deve ter ao menos 16 anos.');
        form.nascimento.focus(); return;
      }

      if(StorageModule.existsCPF(data.cpf)){
        alert('Já existe um registro com este CPF. Verifique ou utilize outro CPF.');
        form.cpf.focus(); return;
      }

      // save
      StorageModule.save({nome:data.nome,email:data.email,cpf:data.cpf,tipo:data.tipo});
      // reset and feedback
      form.reset();
      window.showToast && window.showToast('Cadastro salvo (localStorage)', 3000);
      // navigate to registros
      setTimeout(()=>history.pushState({},'', '/registros') || window.dispatchEvent(new PopStateEvent('popstate')), 400);
    });
  },
  // export helpers for unit tests if needed
  validateCPF, ageFromDOB, maskCPF, maskTel, maskCEP
};
