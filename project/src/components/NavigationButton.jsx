import { useNavigate } from 'react-router-dom';

const NavigationButton = ({ to, label }) => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(to)} style={{ padding: "10px", fontSize: "16px", cursor: "pointer" }}>
      {label}
    </button>
  );
};

export default NavigationButton;
