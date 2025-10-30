
// Template functions returning HTML strings
export default {
  home(){
    return `
      <section class="card">
        <h2>Bem-vindo à Entrega III (SPA)</h2>
        <p class="note">Aplicação demonstrativa com templates JS, SPA básico, armazenamento local e validação avançada.</p>
        <p><a class="btn" href="/cadastro" data-link>Ir ao Cadastro</a></p>
      </section>
    `;
  },
  projects(){
    return `
      <section class="card">
        <h2>Projetos</h2>
        <p>Lista de projetos (exemplo):</p>
        <ul>
          <li><strong>Educar+</strong> — Reforço escolar</li>
          <li><strong>Saúde Itinerante</strong> — Atendimento básico</li>
          <li><strong>Verde Vivo</strong> — Hortas comunitárias</li>
        </ul>
      </section>
    `;
  },
  registerForm(){
    return `
      <section class="card" aria-labelledby="form-title">
        <h2 id="form-title">Cadastro (voluntário / doador)</h2>
        <form id="form-cadastro" novalidate>
          <div class="form-grid">
            <label>Nome completo
              <input id="nome" name="nome" type="text" required minlength="3">
            </label>
            <label>E-mail
              <input id="email" name="email" type="email" required>
            </label>
            <label>CPF
              <input id="cpf" name="cpf" placeholder="000.000.000-00" required>
            </label>
            <label>Telefone
              <input id="telefone" name="telefone" placeholder="(00) 9 0000-0000" required>
            </label>
            <label>Data de Nascimento
              <input id="nascimento" name="nascimento" type="date" required>
            </label>
            <label>CEP
              <input id="cep" name="cep" placeholder="00000-000" required>
            </label>
            <label>Cidade
              <input id="cidade" name="cidade" required>
            </label>
            <label>Estado
              <select id="estado" name="estado" required>
                <option value="">Selecione</option><option>SP</option><option>RJ</option><option>MG</option>
              </select>
            </label>
          </div>
          <div style="margin-top:12px">
            <label>Tipo
              <select id="tipo" name="tipo" required>
                <option value="">Selecione</option><option value="voluntario">Voluntário</option><option value="doador">Doador</option>
              </select>
            </label>
          </div>
          <div style="margin-top:12px;display:flex;gap:8px">
            <button class="btn" type="submit">Enviar</button>
            <button class="btn alt" type="reset">Limpar</button>
          </div>
          <p class="note" style="margin-top:8px">O formulário valida consistência dos dados e previne CPFs duplicados.</p>
        </form>
      </section>
    `;
  },
  registrations(data){
    const rows = data.length ? data.map(d=>`
      <tr>
        <td>${d.nome}</td><td>${d.cpf}</td><td>${d.email}</td><td>${d.tipo}</td>
        <td><button data-delete="${d.cpf}" class="btn alt">Remover</button></td>
      </tr>
    `).join('') : `<tr><td colspan="5">Nenhum registro encontrado</td></tr>`;
    return `
      <section class="card">
        <h2>Registros Salvos (localStorage)</h2>
        <table class="table" aria-label="Registros">
          <thead><tr><th>Nome</th><th>CPF</th><th>E-mail</th><th>Tipo</th><th>Ações</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </section>
    `;
  }
};
