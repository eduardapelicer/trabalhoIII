// js/form.js - Validação avançada com feedback visual
const FormValidator = {
  init() {
    const form = document.querySelector('form');
    if (!form) return;

    form.noValidate = true;
    form.addEventListener('submit', this.handleSubmit);
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearError(input));
    });

    this.applyMasks();
  },

  applyMasks() {
    const masks = {
      cpf: (v) => v.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2'),
      tel: (v) => v.replace(/\D/g,'').slice(0,11).replace(/^(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d)/,'$1-$2'),
      cep: (v) => v.replace(/\D/g,'').slice(0,8).replace(/^(\d{5})(\d)/,'$1-$2')
    };

    document.querySelector('#cpf')?.addEventListener('input', e => e.target.value = masks.cpf(e.target.value));
    document.querySelector('#tel')?.addEventListener('input', e => e.target.value = masks.tel(e.target.value));
    document.querySelector('#cep')?.addEventListener('input', e => e.target.value = masks.cep(e.target.value));
    document.querySelector('#cep')?.addEventListener('blur', this.buscaCEP);
  },

  async buscaCEP(e) {
    const cep = e.target.value.replace(/\D/g,'');
    if (cep.length !== 8) return;
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();
    if (!data.erro) {
      document.querySelector('#endereco').value = data.logradouro;
      document.querySelector('#cidade').value = data.localidade;
      document.querySelector('#estado').value = data.uf;
    }
  },

  validateField(input) {
    const value = input.value.trim();
    let error = '';

    if (input.required && !value) error = 'Campo obrigatório';
    else if (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) error = 'E-mail inválido';
    else if (input.id === 'cpf' && !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value)) error = 'CPF inválido';
    else if (input.id === 'tel' && value.replace(/\D/g,'').length < 10) error = 'Telefone incompleto';

    this.showError(input, error);
    return !error;
  },

  showError(input, msg) {
    this.clearError(input);
    if (msg) {
      const error = document.createElement('small');
      error.className = 'error-text';
      error.style.color = 'var(--danger)';
      error.textContent = msg;
      input.parentNode.appendChild(error);
      input.style.borderColor = 'var(--danger)';
    }
  },

  clearError(input) {
    const error = input.parentNode.querySelector('.error-text');
    if (error) error.remove();
    input.style.borderColor = '';
  },

  handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    let valid = true;

    form.querySelectorAll('input').forEach(input => {
      if (!FormValidator.validateField(input)) valid = false;
    });

    if (valid) {
      const data = Object.fromEntries(new FormData(form));
      localStorage.setItem('voluntario', JSON.stringify(data));
      form.insertAdjacentHTML('beforeend', Templates.alert('success', 'Cadastro realizado com sucesso!'));
      form.reset();
    } else {
      form.insertAdjacentHTML('beforeend', Templates.alert('danger', 'Corrija os erros antes de enviar.'));
    }
  }
};

// Inicializa formulário
function initForm() { FormValidator.init(); }