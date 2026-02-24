import {Card} from "antd";

const WeatherCard = ({ date, max, min }) => {
    return (
      <Card >
          <h3>{date}</h3>
          <p>Макс: {max}°C</p>
          <p>Мин: {min}°C</p>
      </Card>

      // <div style={cardStyle}>
    
      // </div>
    );
  };
  
  export default WeatherCard;