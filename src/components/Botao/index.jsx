import "./botao.style.css";

const Botao = ({ children, ...rest }) => {
  return (
    <button className="botao" {...rest}>
      {children}
    </button>
  );
};

export default Botao;
