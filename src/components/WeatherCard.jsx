const WeatherCard = ({ date, max, min }) => {
    return (
      <div style={cardStyle}>
        <h3>{date}</h3>
        <p>Макс: {max}°C</p>
        <p>Мин: {min}°C</p>
      </div>
    );
  };
  
  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px",
    width: "200px",
  };
  
  export default WeatherCard;