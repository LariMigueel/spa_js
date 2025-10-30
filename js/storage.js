
// localStorage wrapper for registrations
const KEY = 'entrega3_registros';
export default {
  getAll(){
    try{
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    }catch(e){ return []; }
  },
  save(reg){
    const all = this.getAll();
    all.push(reg);
    localStorage.setItem(KEY, JSON.stringify(all));
  },
  existsCPF(cpf){
    const all = this.getAll();
    return all.some(r => r.cpf === cpf);
  },
  remove(cpf){
    const all = this.getAll().filter(r => r.cpf !== cpf);
    localStorage.setItem(KEY, JSON.stringify(all));
  }
};
