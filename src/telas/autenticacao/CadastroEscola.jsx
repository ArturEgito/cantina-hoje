import { useState } from "react";
import './CadastroEscola.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, Link } from 'react-router-dom';
import InputMask from 'react-input-mask';
import axios from 'axios';

function Contaescola() {
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState(false);
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [cep, setCep] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [nomeInstituicao, setNomeInstituicao] = useState('');
  const [emailInstitucional, setEmailInstitucional] = useState('');
  const [loading, setLoading] = useState(false);
  const [endereco, setEndereco] = useState({
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: ''
  });
  const navigate = useNavigate();

  const mostrarSenha = () => setSenhaVisivel(!senhaVisivel);
  const mostrarConfirmaSenha = () => setConfirmaSenhaVisivel(!confirmaSenhaVisivel);

  const buscarCep = async (cep) => {
    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      if (response.data.erro) {
        alert('CEP não encontrado');
        return;
      }
      setEndereco({
        ...endereco,
        logradouro: response.data.logradouro,
        bairro: response.data.bairro,
        cidade: response.data.localidade,
        uf: response.data.uf
      });
    } catch (error) {
      alert('Erro ao buscar CEP');
    }
  };

  const validarFormulario = async (e) => {
    e.preventDefault();
    if (senha !== confirmaSenha) {
      alert('As senhas não correspondem. Por favor, digite novamente.');
      return;
    }

    setLoading(true);
    
    // Simular delay de cadastro
    setTimeout(() => {
      alert('Escola cadastrada com sucesso!');
      setLoading(false);
      navigate('/Telainicio');
    }, 1500);
  };

  const voltarParaInicio = () => navigate('/');
  const irParaLogin = () => navigate('/entraraluno');

  return (
    <div className="school-signup-container">
      <div className="school-background">
        <div className="floating-elements">
          <div className="element">🏫</div>
          <div className="element">📚</div>
          <div className="element">🎓</div>
          <div className="element">📖</div>
          <div className="element">✏️</div>
        </div>
      </div>
      
      <div className="school-header">
        <button className="back-button" onClick={voltarParaInicio}>
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1>Cadastro Escola</h1>
        <div></div>
      </div>

      <div className="school-content">
        <div className="brand-section">
          <div className="brand-logo">
            <span className="logo-icon">🏫</span>
            <h2>FinnEscola</h2>
          </div>
          <p className="brand-subtitle">Cadastre sua instituição</p>
        </div>

        <div className="access-buttons">
          <button
            type="button"
            className="access-btn"
            onClick={() => navigate('/app')}
          >
            Acesso Aluno
          </button>
          <button
            type="button"
            className="access-btn active"
          >
            Acesso Escola
          </button>
        </div>

        <form onSubmit={validarFormulario} className="school-form">
          <div className="input-container">
            <input
              type="text"
              placeholder="Nome da Instituição"
              value={nomeInstituicao}
              onChange={(e) => setNomeInstituicao(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="input-container">
            <InputMask
              mask="99.999.999/9999-99"
              value={cnpj}
              onChange={(e) => setCnpj(e.target.value)}
            >
              {(inputProps) => (
                <input
                  {...inputProps}
                  type="text"
                  placeholder="CNPJ da Instituição"
                  className="form-input"
                  required
                />
              )}
            </InputMask>
          </div>

          <div className="input-container">
            <input
              type="email"
              placeholder="Email Institucional"
              value={emailInstitucional}
              onChange={(e) => setEmailInstitucional(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="input-container">
            <InputMask
              mask="99999-999"
              value={cep}
              onBlur={(e) => buscarCep(e.target.value.replace(/-/g, ''))}
              onChange={(e) => setCep(e.target.value)}
            >
              {(inputProps) => (
                <input
                  {...inputProps}
                  type="text"
                  placeholder="CEP"
                  className="form-input"
                  required
                />
              )}
            </InputMask>
          </div>

          <div className="address-grid">
            <input
              type="text"
              placeholder="Logradouro"
              value={endereco.logradouro}
              className="form-input"
              required
              readOnly
            />
            <input
              type="text"
              placeholder="Número"
              value={endereco.numero}
              onChange={(e) => setEndereco({...endereco, numero: e.target.value})}
              className="form-input"
              required
            />
            <input
              type="text"
              placeholder="Bairro"
              value={endereco.bairro}
              className="form-input"
              required
              readOnly
            />
            <input
              type="text"
              placeholder="Cidade"
              value={endereco.cidade}
              className="form-input"
              required
              readOnly
            />
            <input
              type="text"
              placeholder="UF"
              value={endereco.uf}
              className="form-input uf-input"
              required
              readOnly
            />
          </div>

          <div className="input-container">
            <input
              type={senhaVisivel ? "text" : "password"}
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="form-input"
              required
            />
            <button 
              type="button" 
              className="password-toggle"
              onClick={mostrarSenha}
            >
              <FontAwesomeIcon icon={senhaVisivel ? faEyeSlash : faEye} />
            </button>
          </div>

          <div className="input-container">
            <input
              type={confirmaSenhaVisivel ? "text" : "password"}
              placeholder="Confirme sua senha"
              value={confirmaSenha}
              onChange={(e) => setConfirmaSenha(e.target.value)}
              className="form-input"
              required
            />
            <button 
              type="button" 
              className="password-toggle"
              onClick={mostrarConfirmaSenha}
            >
              <FontAwesomeIcon icon={confirmaSenhaVisivel ? faEyeSlash : faEye} />
            </button>
          </div>

          <button 
            type="submit" 
            className={`school-button ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'Cadastrando...' : 'Cadastrar Instituição'}
          </button>
        </form>

        <div className="login-section">
          <p>Já possui conta?</p>
          <button className="login-button" onClick={irParaLogin}>
            Fazer login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contaescola;